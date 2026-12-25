export function setupDirectory(root: HTMLElement) {
  const search = root.querySelector<HTMLInputElement>('input[type=search]')!;
  const year = root.querySelector('select')!;
  const reports = root.querySelector<HTMLInputElement>('input[type=checkbox]')!;
  const clear = root.querySelector('button')!;
  const summary = root.querySelector('output')!;
  const cards = Array.from(root.querySelectorAll('details'));
  const plural = (count:number, noun:string) => count+' '+noun+(count===1?'':'s');
  const normalize = (s:string) => s.toLowerCase().replace(/[-_/]/g,' ');
  function update() {
    const text = normalize(search.value.trim());
    let count = 0, groups = 0;
    clear.hidden = !(text || year.value || reports.checked);
    for (const card of cards) {
      const name = normalize(card.querySelector('strong')!.textContent!);
      let matches = 0;
      for (const row of Array.from(card.querySelectorAll<HTMLTableRowElement>('tbody tr'))) {
        const content = name+' '+normalize(row.cells[0].textContent!);
        const period = row.cells[1].textContent!.toLowerCase();
        row.hidden = !text.split(/\s+/).every(term=>content.includes(term)) ||
          !period.includes(year.value) || (reports.checked && !row.querySelector('a'));
        if (!row.hidden) matches++;
      }
      card.hidden = !matches;
      card.open = !!matches && !!text;
      card.querySelector('summary span')!.textContent = plural(matches,'review');
      if (matches) groups++;
      count += matches;
    }
    summary.textContent = count ? plural(count,'review')+' across '+plural(groups,'organization') : 'No reviews match these filters.';
  }
  function reset() {
    search.value = year.value = '';
    reports.checked = false;
    update();
    search.focus();
  }
  root.addEventListener('input',update);
  clear.addEventListener('click',reset);
  update();
  return () => {
    root.removeEventListener('input',update);
    clear.removeEventListener('click',reset);
  };
}
