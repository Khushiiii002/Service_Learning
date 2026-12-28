/// <reference lib="dom" />
export const activities = {
  numbers: { name: 'Number tracing', icon: '123', color: '#f8ddaf', instruction: 'Start at the bold number. Trace each copy.', sample: '0123456789', field: 'Digits to practise' },
  letters: { name: 'Letter tracing', icon: 'Aa', color: '#e2d8f4', instruction: 'Say the letter. Trace each copy.', sample: 'ABCDE', field: 'Letters to practise' },
  frames: { name: 'Count the dots', icon: '⠿', color: '#cce5da', instruction: 'Count the dots. Write how many you see.', sample: '2 4 6 8 10', field: 'Numbers from 0 to 10, separated by spaces' },
  match: { name: 'Letter pairs', icon: 'A a', color: '#f7cfc7', instruction: 'Draw a line from each capital to its small letter.', sample: 'BDFHN', field: 'Different letters to match' },
  pairs: { name: 'Word matching', icon: '↔', color: '#eedbbd', instruction: 'Draw a line to match the words that belong together.', sample: 'bird = nest\nbee = hive\ndog = kennel', field: 'Matching words, one pair per line (bird = nest)' },
  bigger: { name: 'Which is bigger?', icon: '3 > 2', color: '#cddff3', instruction: 'Circle the bigger number in each pair.', sample: '2 5\n8 3\n1 4\n6 9', field: 'Number pairs, one pair per line' },
};
export type Activity = keyof typeof activities;
export function readItems(kind: Activity, raw: string): string[] {
  if (kind === 'pairs') {
    const pairs = raw.trim().split(/\n+/).map(line => line.split('=').map(word => word.trim()));
    if (pairs.some(pair => pair.length !== 2 || pair.some(word => !word))) return [];
    return pairs.map(pair => pair.join('='));
  }
  if (kind === 'frames') {
    const values = raw.trim().split(/[\s,]+/);
    if (values.some(v => !/^(10|[0-9])$/.test(v))) return [];
    return values;
  }
  if (kind === 'bigger') {
    const pairs = raw.trim().split(/\n+/).map(line => line.trim().split(/[\s,]+/));
    if (pairs.some(pair => pair.length !== 2 || pair.some(v => !/^\d{1,3}$/.test(v)) || Number(pair[0]) === Number(pair[1]))) return [];
    return pairs.map(pair => pair.join(' '));
  }
  const letters = raw.replace(/\s/g, '');
  if (kind === 'numbers') return /^\d+$/.test(letters) ? [...letters] : [];
  if (!/^[a-z]+$/i.test(letters)) return [];
  return kind === 'match' ? [...new Set(letters.toUpperCase())] : [...letters];
}
export function flower(c: CanvasRenderingContext2D, x: number, y: number, size: number) {
  c.save(); c.translate(x,y);
  for (let i=0;i<8;i++) {
    c.rotate(Math.PI/4); c.fillStyle='#e78d69'; c.beginPath(); c.ellipse(0,-size*.46,size*.22,size*.38,0,0,2*Math.PI); c.fill();
  }
  c.fillStyle='#f8d477'; c.beginPath(); c.arc(0,0,size*.28,0,Math.PI*2); c.fill(); c.restore();
}
export const rowsPerPage = 5;
export function paintPage(canvas: HTMLCanvasElement, kind: Activity, items: string[], title: string, repeats: number, page: number, scale: number, large: boolean) {
  canvas.width=794*scale; canvas.height=1123*scale;
  const c=canvas.getContext('2d');
  if (!c) throw new Error('The browser could not draw the worksheet.');
  c.scale(scale,scale); c.fillStyle='#fff'; c.fillRect(0,0,794,1123);
  const ink='#243c36';
  function label(text: string,x:number,y:number,size:number,color=ink,bold=false,width=665) {
    c!.font=(bold?'bold ':'')+size+'px Arial'; c!.fillStyle=color; c!.fillText(text,x,y,width);
  }
  function rule(x:number,y:number,w:number) { c!.strokeStyle='#9aaba2'; c!.beginPath(); c!.moveTo(x,y); c!.lineTo(x+w,y); c!.stroke(); }
  c.fillStyle=activities[kind].color; c.fillRect(0,0,794,14);
  label('Name',54,70,18); rule(110,72,300); label('Date',454,70,18); rule(510,72,225);
  flower(c,704,154,48); label(title || activities[kind].name,54,165,46,ink,true,570);
  label(activities[kind].instruction,55,215,23);
  const rows=items.slice(page*rowsPerPage,(page+1)*rowsPerPage);
  rows.forEach((item,i) => {
    const y=330+149*i;
    if(kind==='numbers'||kind==='letters'){
      label(item,75,y,large?78:60,ink,true);
      for(let j=0;j<repeats;j++){
        const x=206+j*(500/repeats); label(item,x,y,large?78:60,'#809387'); rule(x-8,y+8,Math.min(72,440/repeats));
      }
    } else if(kind==='frames'){
      for(let n=0;n<10;n++){
        const x=70+(n%5)*49, top=y-60+Math.floor(n/5)*49;
        c.strokeStyle=ink; c.strokeRect(x,top,49,49);
        if(n<Number(item)){ c.fillStyle='#507c6a'; c.beginPath(); c.arc(x+24,top+24,16,0,Math.PI*2); c.fill(); }
      }
      rule(525,y+20,130);
    } else if(kind==='pairs'){
      label(item.split('=')[0],80,y,large?42:34,ink,false,235);
      label(rows[(i+1)%rows.length].split('=')[1],460,y,large?42:34,ink,false,250);
    } else if(kind==='match'){
      label(item,120,y,large?72:55); label(rows[(i+1)%rows.length].toLowerCase(),575,y,large?72:55);
    } else {
      const [left,right]=item.split(' '); label(left,130,y,large?72:55); label(right,500,y,large?72:55);
    }
    rule(54,y+62,686);
  });
  label('Worksheet Studio',54,1070,17); label(String(page+1)+' / '+Math.ceil(items.length/rowsPerPage),665,1070,17);
}
