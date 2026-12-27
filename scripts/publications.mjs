import { createHash } from 'node:crypto';
import { createWriteStream, existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { finished } from 'node:stream/promises';
import PDFDocument from 'pdfkit';

const papers = JSON.parse(readFileSync('data/publications.json', 'utf8'));
const ids = new Set(), entries = new Set(), ranks = new Set();
for (const p of papers) {
  const entry = [p.title, p.year, p.venue].join('|').toLowerCase();
  if (!p.id || ids.has(p.id) || entries.has(entry) || !p.title || !p.venue ||
      !Number.isInteger(p.year) || !p.authors?.length || p.authors.some(a => !a.trim() || a.includes('…')) ||
      (p.url && new URL(p.url).protocol !== 'https:') ||
      (p.selected != null && (!p.url || !Number.isInteger(p.selected) || p.selected < 1 || ranks.has(p.selected)))) {
    throw new Error('Check publication ' + p.id);
  }
  ids.add(p.id);
  entries.add(entry);
  if (p.selected) ranks.add(p.selected);
}
papers.sort((a,b) => b.year - a.year || a.title.localeCompare(b.title, 'en'));

// Reuse the checked-in PDF only when both its inputs and its contents match.
const output = 'public/Ethernal-Publications.pdf';
const stamp = 'scripts/publications.sha256';
const inputs = createHash('sha256');
for (const path of [new URL(import.meta.url), 'data/publications.json', 'package-lock.json']) {
  inputs.update(readFileSync(path, 'utf8').replace(/\r\n/g, '\n'));
}
for (const path of ['scripts/fonts/Inter_400Regular.ttf', 'scripts/fonts/Inter_700Bold.ttf',
                   'public/brand/ethernal-symbol-gradient.png']) {
  inputs.update(readFileSync(path));
}
const fingerprint = inputs.digest('hex');
const signature = () => fingerprint + ' ' + createHash('sha256').update(readFileSync(output)).digest('hex');
if (existsSync(output) && existsSync(stamp) && readFileSync(stamp, 'utf8').trim() === signature()) {
  console.log('Publication PDF is current:', papers.length, 'publications');
  process.exit(0);
}

const pdf = new PDFDocument({size:'A4', margin:0, autoFirstPage:false, bufferPages:true,
  info:{Title:'Scientific Publications | Ethernal', Author:'Ethernal', Subject:'Research by members of the Ethernal team'}});
pdf.registerFont('regular', 'scripts/fonts/Inter_400Regular.ttf');
pdf.registerFont('bold', 'scripts/fonts/Inter_700Bold.ttf');
const temporary = output + '.' + process.pid + '.tmp';
const out = createWriteStream(temporary);
pdf.pipe(out);
const ink='#151B32', violet='#6041B7', muted='#485470', rule='#DEE1EF';
const left=41, right=554, column=98, width=right-column;
function print(s, x, y, size, color, face='regular', options={}) {
  pdf.font(face).fontSize(size).fillColor(color).text(s,x,y,{lineBreak:false,...options});
}
function line(y) {
  pdf.moveTo(left,y).lineTo(right,y).strokeColor(rule).lineWidth(.65).stroke();
}
function startPage() {
  pdf.addPage();
  pdf.image('public/brand/ethernal-symbol-gradient.png',left-5,26,{width:30});
  print('ethernal',left+29,29,17,ink,'bold');
  print('Scientific Publications',left,69,24,ink,'bold');
  print('Research by members of the Ethernal team',left,104,10,muted);
  print(papers.at(-1).year+' – '+papers[0].year,469,34,10,violet,'bold',{width:85,align:'right'});
  line(132);
}
const rows = p => [[p.title,11.25,ink,'bold'],[p.authors.join(', '),9.5,muted,'regular'],[p.venue,9.5,violet,'regular']];
const opts={width,lineBreak:true,lineGap:1.25};
startPage();
const heights=papers.map(p=>rows(p).reduce((h,[s,size,,face])=>
  h+pdf.font(face).fontSize(size).heightOfString(s,opts)+3,0)+16);
const available=650;
if (Math.max(...heights)>available) throw new Error('Publication exceeds page height');
// Rebalance the last pages so a lone reference never needs its own page.
const groups=[];
let used=0;
heights.forEach((h,i)=>{
  if(!i || used+h>available){groups.push([]); used=0;}
  groups.at(-1).push(i);
  used+=h;
});
const total=group=>group.reduce((sum,i)=>sum+heights[i],0);
for(let i=groups.length-1;i>0;i--) {
  const current=groups[i],prev=groups[i-1];
  while(prev.length>1 && total(prev)-total(current)>heights[prev.at(-1)] &&
        total(current)+heights[prev.at(-1)]<=available) current.unshift(prev.pop());
}
groups.forEach((group,page)=>{
  if(page) startPage();
  let top=132;
  const extra=(available-total(group))/group.length;
  for(const i of group){
    const p=papers[i];
    let y=top+9+extra/2;
    print(String(p.year),left,y,11.25,violet,'bold');
    for(const [s,size,color,face] of rows(p)){
      print(s,column,y,size,color,face,{...opts,...(s===p.title && p.url ? {link:p.url}: {})});
      y=pdf.y+3;
    }
    top+=heights[i]+extra;
    line(top);
  }
  print('ethernal.tech',left,799,9,muted,'regular',{link:'https://ethernal.tech/',lineBreak:true,width:120});
  print((page+1)+' / '+groups.length,469,799,9,muted,'regular',{width:85,align:'right'});
});
pdf.end();
await finished(out);
renameSync(temporary, output);
writeFileSync(stamp, signature() + '\n');
console.log('Rendered', papers.length, 'publications on', groups.length, 'pages');
