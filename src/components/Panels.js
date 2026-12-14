import {useState,useMemo,useRef} from 'react';
import {h} from '../h.js';
import {I} from './Icon.js';
import {mk,ROOMS,OPEN,FILL,PW,PL,S,OX,OY,NAVY,area,ft} from '../data/sample.js';
/* ---- Right panel tabs ---- */
function Props({r,upd,del}){
 const [w,setW]=useState(r?r.w:0),[l,setL]=useState(r?r.h:0);const k=r&&r.id+r.w+r.h;
 const prev=useRef(k);if(prev.current!==k){prev.current=k;if(r){setW(r.w);setL(r.h)}}
 if(!r)return h`<div className="pb"><div className="info">Select a room on the drawing to inspect and edit it.</div></div>`;
 const F=(lab,el,c='')=>h`<label className=${'fld '+c}>${lab}${el}</label>`;
 return h`<div className="pb"><h3>Selected room</h3><div className="f">
  ${F('Room name',h`<input value=${r.name} onChange=${e=>upd(r.id,{name:e.target.value})}/>`,'w')}
  ${F('Room type',h`<select value=${r.type} onChange=${e=>upd(r.id,{type:e.target.value})}>${Object.keys(FILL).map(t=>h`<option key=${t}>${t}</option>`)}</select>`,'w')}
  ${F('Width (ft)',h`<input type="number" min="3" value=${w} onChange=${e=>setW(+e.target.value)}/>`)}
  ${F('Length (ft)',h`<input type="number" min="3" value=${l} onChange=${e=>setL(+e.target.value)}/>`)}</div>
  <div className="row"><button className="btn pri" onClick=${()=>w>=3&&l>=3&&upd(r.id,{w,h:l})}>Edit dimensions</button></div>
  <h3>Geometry</h3><div className="kv"><span>Area</span><b>${area(r)} sq ft</b></div>
  <div className="kv"><span>Position X, Y</span><b>${r.x}', ${r.y}'</b></div>
  <h3>Room properties</h3><div className="f">
  ${F('Ventilation',h`<select value=${r.p.vent} onChange=${e=>upd(r.id,{p:{...r.p,vent:e.target.value}})}><option>Natural</option><option>Mechanical</option></select>`)}
  ${F('Ceiling height',h`<input value=${r.p.ceil} onChange=${e=>upd(r.id,{p:{...r.p,ceil:e.target.value}})}/>`)}
  ${F('Flooring',h`<input value=${r.p.floor} onChange=${e=>upd(r.id,{p:{...r.p,floor:e.target.value}})}/>`,'w')}</div>
  <div className="row"><button className="btn dng" onClick=${()=>del(r.id)}><${I} n="trash"/>Delete room</button></div></div>`}

const SUG=["Increase the kitchen width to 12 feet and move the dining area beside it.","Add a window to the common bathroom.","Make Bedroom 2 twelve feet wide.","Add a pooja nook near the living room."];
function Modify({log,addLog}){
 const [t,setT]=useState('');
 return h`<div className="pb"><div className="info"><b>Editing: Residence 30×40 – v3.</b> Instructions modify the current plan; they do not start a new design.</div>
 <h3>Modification instruction</h3><textarea rows="4" value=${t} onChange=${e=>setT(e.target.value)} placeholder="Describe a change to the existing plan..."/>
 <div className="row"><button className="btn pri" disabled=${!t.trim()} onClick=${()=>{addLog(t);setT('')}}><${I} n="spark"/>Apply changes</button></div>
 <div className="note">Prototype: no AI backend is connected, so instructions are logged but the drawing is not changed.</div>
 <h3>Suggested prompts</h3>${SUG.map(s=>h`<span key=${s} className="sug" onClick=${()=>setT(s)}>${s}</span>`)}
 <h3>Modification history</h3>${log.map((m,i)=>h`<div className="item" key=${i}><span className=${m.n?'warn':'ok'}><${I} n=${m.n?'warn':'ok'} s=${15}/></span><div>${m.t}<div style=${{color:'var(--mut)',fontSize:11}}>${m.when}${m.n?' · not executed (demo)':''}</div></div></div>`)}</div>`}

function Validate({rooms}){
 const res=useMemo(()=>{
  const ov=[];rooms.forEach((a,i)=>rooms.slice(i+1).forEach(b=>{if(a.x<b.x+b.w-.01&&b.x<a.x+a.w-.01&&a.y<b.y+b.h-.01&&b.y<a.y+a.h-.01)ov.push(`${a.name} / ${b.name}`)}));
  const out=rooms.filter(r=>r.x<0||r.y<0||r.x+r.w>PW||r.y+r.h>PL).map(r=>r.name);
  const cov=rooms.reduce((s,r)=>s+area(r),0),cnt=t=>rooms.filter(r=>r.type===t).length;
  const miss=[cnt('Living')<1&&'Living',cnt('Kitchen')<1&&'Kitchen',cnt('Dining')<1&&'Dining',cnt('Bedroom')<2&&'2 bedrooms',cnt('Bathroom')<2&&'2 bathrooms'].filter(Boolean);
  return[{t:'Room overlap detection',ok:!ov.length,d:ov.length?'Overlap: '+ov.join('; '):'No overlapping rooms found'},
  {t:'Plot boundary validation',ok:!out.length,d:out.length?'Outside plot: '+out.join(', '):'All rooms inside 30′ × 40′ plot'},
  {t:'Dimension consistency',ok:cov===PW*PL,d:`Rooms cover ${cov} of ${PW*PL} sq ft`},
  {t:'Missing room detection',ok:!miss.length,d:miss.length?'Missing: '+miss.join(', '):'Required room types present'},
  {t:'Door & window placement',ok:null,d:'Sample result: windows present in bedrooms and kitchen; review Utility ventilation'}]},[rooms]);
 return h`<div className="pb"><h3>Automated geometric checks</h3>${res.map(r=>h`<div className="item" key=${r.t}><span className=${r.ok===null?'warn':r.ok?'ok':'bad'}><${I} n=${r.ok?'ok':'warn'} s=${15}/></span><div><b>${r.t}</b><div style=${{color:'var(--mut)'}}>${r.d}</div></div></div>`)}
 <div className="note"><b>Not a code-compliance approval.</b> These checks only test drawing geometry. Setbacks, FAR, NBC/local by-laws, structural and fire requirements must be reviewed and approved by a licensed professional and the local authority.</div></div>`}

function Export({say}){return h`<div className="pb"><h3>Export drawing</h3><div className="exp">${['PDF','PNG','DXF'].map(f=>h`<button key=${f} className="btn" onClick=${()=>say(f+' export is not implemented in this prototype.')}><${I} n="dl" s=${20}/>${f}</button>`)}</div>
 <div className="note">Demonstration controls. Real export will come from the FastAPI/geometry engine.</div></div>`}


export {Props,Modify,Validate,Export};
