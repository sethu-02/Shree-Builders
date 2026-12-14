import {useState,useMemo,useRef} from 'react';
import {h} from '../h.js';
import {I} from './Icon.js';
import {mk,ROOMS,OPEN,FILL,PW,PL,S,OX,OY,NAVY,area,ft} from '../data/sample.js';
/* ---- Other views ---- */
function Generator({sketch,say}){
 const [p,setP]=useState("Generate a 2BHK residential house on a 30 × 40 feet plot. Include two bedrooms, two bathrooms, a spacious living room, kitchen, dining area and proper ventilation. The master bedroom should have an attached bathroom.");
 const [file,setFile]=useState('');const F=(l,e)=>h`<label className="fld">${l}${e}</label>`;
 return h`<div className="page"><h2>${sketch?'Sketch to Floor Plan':'Floor Plan Generator'}</h2><div className="sub">${sketch?'Upload an existing sketch or drawing and describe how to interpret it.':'Describe the building or enter plot parameters.'}</div>
 <div className="gen"><div className="card"><label className="fld">Design brief<textarea rows="9" value=${p} onChange=${e=>setP(e.target.value)} placeholder="Describe the building you want to design..."/></label>
  <label className="drop" style=${{marginTop:12}}><input type="file" accept="image/*,.pdf,.dxf" hidden onChange=${e=>setFile(e.target.files[0]?.name||'')}/><${I} n="ul" s=${20}/><div>${file||'Upload sketch or architectural drawing (PNG, JPG, PDF, DXF)'}</div></label>
  <div className="row"><button className="btn pri" style=${{flex:'none',padding:'9px 18px'}} onClick=${()=>say('Generation is not connected yet. This prototype has no AI backend.')}><${I} n="spark"/>Generate Floor Plan</button></div></div>
 <div className="card"><div className="f">${F('Plot width',h`<input type="number" defaultValue="30"/>`)}${F('Plot length',h`<input type="number" defaultValue="40"/>`)}
  ${F('Unit',h`<select><option>Feet</option><option>Metres</option></select>`)}${F('Floors',h`<input type="number" defaultValue="1" min="1"/>`)}
  ${F('Bedrooms',h`<input type="number" defaultValue="2" min="1"/>`)}${F('Bathrooms',h`<input type="number" defaultValue="2" min="1"/>`)}
  ${F('Entrance direction',h`<select defaultValue="South">${['North','South','East','West'].map(d=>h`<option key=${d}>${d}</option>`)}</select>`)}</div></div></div></div>`}

const PROJ=[['Residence 30×40 – v3','12 Dec 2026','30 × 40 ft',1,0],['Sharma Duplex','08 Dec 2026','40 × 50 ft',2,1],['Lakeview 3BHK','29 Nov 2026','35 × 45 ft',1,2],['Compact Studio Home','14 Nov 2026','20 × 30 ft',1,3]];
const Thumb=({k})=>h`<svg viewBox="0 0 120 100" width="100%" height="100%"><g fill="#f4f7fb" stroke=${NAVY} strokeWidth="2">${[[[20,10,50,40],[70,10,30,40],[20,50,30,40],[50,50,50,40]],[[15,10,45,35],[60,10,45,35],[15,45,30,45],[45,45,60,45]],[[20,10,30,80],[50,10,50,30],[50,40,50,50]],[[25,15,70,30],[25,45,35,40],[60,45,35,40]]][k].map((r,i)=>h`<rect key=${i} x=${r[0]} y=${r[1]} width=${r[2]} height=${r[3]}/>`)}</g></svg>`;
function Projects({open}){return h`<div className="page"><h2>My Projects</h2><div className="sub">Sample saved projects (stored locally once SQLite is connected).</div><div className="grid3">${PROJ.map(p=>h`<div className="pc" key=${p[0]}><div className="th"><${Thumb} k=${p[4]}/></div><div><b>${p[0]}</b><div style=${{color:'var(--mut)',margin:'3px 0 10px'}}>Plot ${p[2]} · ${p[3]} floor${p[3]>1?'s':''}<br/>Modified ${p[1]}</div><button className="btn" onClick=${open}>Open project</button></div></div>`)}</div></div>`}
function History({log}){return h`<div className="page"><h2>Design History</h2><div className="sub">Versions and modification instructions for the current project.</div><div className="card" style=${{maxWidth:640}}>${log.map((m,i)=>h`<div className="item" key=${i}><span className="ok"><${I} n="hist" s=${15}/></span><div>${m.t}<div style=${{color:'var(--mut)',fontSize:11}}>${m.when}</div></div></div>`)}</div></div>`}
const Info=({title,body})=>h`<div className="page"><h2>${title}</h2><div className="sub">${body}</div></div>`;


export {Generator,Projects,History,Info};
