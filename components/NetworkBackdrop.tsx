import SignalVisibility from './SignalVisibility';

const links = [
  ['M744 310 V132 Q744 110 722 110 H436 Q414 110 414 88 V61 H143',143,61,45],
  ['M744 310 V97 Q744 75 766 75 H1132 Q1154 75 1154 53 V29',1154,29,52],
  ['M744 310 H648 Q626 310 626 288 V172 Q626 150 604 150 H207 L141 216 H42',42,216,62],
  ['M744 310 V468 Q744 488 724 488 H653 L566 575 H350 Q330 575 330 595 V620 H94',94,620,57],
  ['M744 310 V565 Q744 587 766 587 H921 L951 617 H1308',1308,617,69],
  ['M744 310 L793 359 H1268 Q1290 359 1290 381 V519 L1375 604 H1392',1392,604,86],
  ['M744 310 V132 Q744 110 722 110 H637 L566 39 H493',493,39,65],
  ['M744 310 V97 Q744 75 766 75 H838 L881 32 H956',956,32,72],
  ['M744 310 L793 359 H1268 Q1290 359 1290 337 V118 L1336 72 H1380',1380,72,79],
  ['M744 310 V468 Q744 488 724 488 H653 L566 575 H530 L463 642 H403',403,642,54],
  ['M744 310 V565 Q744 587 766 587 H845 L898 640 H942',942,640,60],
  ['M744 310 V468 Q744 488 724 488 H653 L566 575 H350 L296 521 H96 L49 474',49,474,67],
] as const;
const quorum = links.map(l=>l[3]).sort((a,b)=>a-b)[8];
export default function NetworkBackdrop(){
  return <SignalVisibility>
    <input type="checkbox" aria-label="Pause background animation" className="signal-pause"/>
    <svg aria-hidden="true" viewBox="0 0 1440 680" preserveAspectRatio="none">
      <style>{links.map(([, , ,a],i)=>{
        const start=3+Math.max(0,i-5)*2, hit=23+i;
        return `
        @keyframes packet${i}{
          0%,${start}%{offset-distance:0%;opacity:0;offset-rotate:auto}
          ${start+2}%{opacity:.94}
          ${hit}%{offset-distance:100%;opacity:.9;offset-rotate:auto}
          ${hit+1}%{offset-distance:100%;opacity:0;offset-rotate:auto}
          ${a-14}%{offset-distance:100%;opacity:0;offset-rotate:reverse}
          ${a-12}%{opacity:.94}
          ${a}%{offset-distance:0%;opacity:.9;offset-rotate:reverse}
          ${a+1}%,100%{offset-distance:0%;opacity:0;offset-rotate:reverse}
        }
        @keyframes arrival${i}{
          0%,${hit-1}%,${hit+5}%,100%{opacity:0}
          ${hit+1}%{opacity:.8}
        }`
      }).join('')+`
        @keyframes agreement{0%,${quorum}%,100%{opacity:0}${quorum+4}%{opacity:.23}${quorum+13}%{opacity:0}}
      `}</style>
      <defs>
        <linearGradient id="signalLine"><stop stopColor="#638fee"/><stop offset="1" stopColor="#ad7aff"/></linearGradient>
        <radialGradient id="halo"><stop stopColor="#9571ff" stopOpacity=".55"/><stop offset="1" stopColor="#715aff" stopOpacity="0"/></radialGradient>
      </defs>
      <g fill="none" stroke="#8582ed" strokeWidth=".8" opacity=".16">
        <path d="M-10 100H318L350 132H549M406 0V84L421 99H598M682 0V154L724 196V261M773 0V48H1026L1074 0M761 211V134L798 97H1268L1320 45H1450M0 557H273L321 509H580L615 474H685M0 645H416L468 593H606L728 471V374M552 682V627H701L770 558V386M886 680L940 626H1126L1154 598H1450M1440 167H1344V481L1439 576"/>
        <path strokeDasharray="3 8" d="M0 122H282L326 166H548M720 0V81H485M0 592H252L292 552H539M792 683V613H896L962 547H1430M1018 0V48H1334L1394 108H1440"/>
      </g>
      {links.map(([d,x,y],i)=><g key={d}>
        <path d={d} fill="none" stroke="url(#signalLine)" strokeOpacity=".25"/>
        <circle cx={x} cy={y} r="14" fill="url(#halo)"/>
        <circle cx={x} cy={y} r="2.6" fill="#afa6ff"/>
        <circle cx={x} cy={y} r="25" fill="url(#halo)" className="packet" style={{animationName:'arrival'+i}}/>
        {Array.from({length:10},(_,j)=>
          <g key={j} className="packet" style={{offsetPath:'path("'+d+'")',offsetAnchor:'0px 0px',animationName:'packet'+i,animationDelay:(-1625+j*20)+'ms'}}>
            {j===0?<><circle r="13" fill="url(#halo)"/><circle r="3.1" fill="#dedfff"/></>:
              <path d="M-2.5 0H2.5" stroke={j<4?'#aba6ff':'#806aff'} strokeWidth={3-j*.16} strokeLinecap="round" strokeOpacity={.74*(1-j/10)}/>}
          </g>)}
      </g>)}
      <circle cx="744" cy="310" r="32" fill="url(#halo)"/>
      <circle cx="744" cy="310" r="3.5" fill="#b2aeff"/>
      <g className="agreement">
        {links.map(([d])=><path key={d} d={d} stroke="#aa94ff" fill="none" strokeWidth="1.35"/>)}
        <circle cx="744" cy="310" r="66" fill="url(#halo)"/>
      </g>
    </svg>
  </SignalVisibility>
}
