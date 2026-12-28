/// <reference lib="dom" />
import React, { useEffect, useRef, useState } from 'react';
import { activities, type Activity, paintPage, readItems, rowsPerPage } from './worksheets';
import './studio.css';

const keys = Object.keys(activities) as Activity[];
const initialInputs = Object.fromEntries(keys.map(k => [k, activities[k].sample])) as Record<Activity,string>;
export function TeacherStudio(): React.JSX.Element {
  const [kind,setKind]=useState<Activity>('numbers');
  const [inputs,setInputs]=useState(initialInputs);
  const [titles,setTitles]=useState<Partial<Record<Activity,string>>>({});
  const [repeats,setRepeats]=useState(3);
  const [large,setLarge]=useState(false);
  const [copies,setCopies]=useState(1);
  const [page,setPage]=useState(0);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const canvas=useRef<HTMLCanvasElement>(null);
  const activity=activities[kind], raw=inputs[kind], title=titles[kind] ?? activity.name;
  const items=readItems(kind,raw), pages=Math.ceil(items.length/rowsPerPage);
  const current=Math.max(0,Math.min(page,pages-1));
  useEffect(()=>{
    if(canvas.current && pages) paintPage(canvas.current,kind,readItems(kind,raw),title,repeats,current,2,large);
  },[kind,raw,title,repeats,current,large,pages]);
  async function download(){
    if(!items.length || busy) return;
    setBusy(true); setMessage('');
    try {
      const { jsPDF }=await import('jspdf');
      const pdf=new jsPDF({unit:'mm',format:'a4',compress:true});
      const sheet=document.createElement('canvas');
      for(let copy=0;copy<copies;copy++){
        for(let i=0;i<pages;i++){
          if(copy || i) pdf.addPage();
          paintPage(sheet,kind,items,title,repeats,i,2,large);
          pdf.addImage(sheet,'PNG',0,0,210,297,'page-'+i,'FAST');
        }
      }
      pdf.save((title.trim().replace(/[^\p{L}\p{N} -]/gu,'').slice(0,65)||'Worksheet')+'.pdf');
      setMessage('PDF ready. Check your downloads.');
    } catch { setMessage('The PDF could not be saved. Please try again.'); }
    finally { setBusy(false); }
  }
  return <main className="studio">
    <header className="mast"><div className="wordmark"><span className="mark" aria-hidden="true">✿</span> Worksheet Studio</div><span>Teacher workspace</span></header>
    <div className="intro"><h1>Make a worksheet</h1><p>Choose an activity and adapt it for your learners.</p></div>
    <div className="desk"><section className="controls" aria-label="Worksheet editor">
      <h2>Activity library</h2><div className="library">{keys.map(k=><button key={k} aria-pressed={k===kind} onClick={()=>{setKind(k);setPage(0);setMessage('');}} className="activity">
      <span aria-hidden="true" className="tile" style={{background:activities[k].color}}>{activities[k].icon}</span><span>{activities[k].name}</span></button>)}</div>
      <h2>Worksheet settings</h2>
      <label>Worksheet title<input maxLength={60} value={title} onChange={e=>setTitles({...titles,[kind]:e.target.value})}/></label>
      <label>{activity.field}<textarea rows={kind==='bigger'||kind==='pairs'?4:2} value={raw} maxLength={120} onChange={e=>{setInputs({...inputs,[kind]:e.target.value});setPage(0);setMessage('');}} aria-invalid={!pages}/></label>
      {!pages && <p role="alert">Enter {kind==='pairs'?'two words separated by = on each line':kind==='bigger'?'two different numbers (0–999) on each line':kind==='frames'?'numbers between 0 and 10':kind==='numbers'?'digits from 0 to 9':'letters from A to Z'} to preview this activity.</p>}
      <div className="options">{(kind==='numbers'||kind==='letters') && <label>Traces per row<select value={repeats} onChange={e=>setRepeats(Number(e.target.value))}>{[1,2,3,4,5,6].map(x=><option key={x}>{x}</option>)}</select></label>}
      <label>Copies<select value={copies} onChange={e=>setCopies(Number(e.target.value))}>{[1,2,3,4,5].map(x=><option key={x}>{x}</option>)}</select></label></div>
      {kind!=='frames' && <label className="check"><input type="checkbox" checked={large} onChange={e=>setLarge(e.target.checked)}/> Extra-large practice text</label>}
      <button className="download" disabled={busy||!pages} onClick={download}>{busy?'Preparing PDF…':'Download PDF'} <span aria-hidden="true">↓</span></button>
      <span role="status">{message}</span>
    </section>
    <section className="preview-pane" aria-label="Worksheet preview"><div className="preview-head"><h2>Live preview</h2><span>A4 · Portrait</span></div>
      <div className="sheet-well">{pages ? <canvas ref={canvas} aria-label={activity.name+' worksheet, page '+(current+1)+'. '+activity.instruction+' Items: '+items.slice(current*rowsPerPage,(current+1)*rowsPerPage).join(', ')} role="img"/> : <p>Add your activity content to see the worksheet.</p>}</div>
      {pages>0 && <nav aria-label="Preview pages"><button disabled={!current} onClick={()=>setPage(current-1)}>← Previous</button><span>Page {current+1} of {pages}</span><button disabled={current>=pages-1} onClick={()=>setPage(current+1)}>Next →</button></nav>}
    </section></div></main>;
}
