import {useState,useMemo,useRef,useEffect} from 'react';
import {h} from './h.js';
import {I} from './components/Icon.js';
import {mk,ROOMS,OPEN,FILL,PW,PL,S,OX,OY,NAVY,area,ft} from './data/sample.js';
import {Canvas} from './components/Canvas.js';
import {Props,Modify,Validate,Export} from './components/Panels.js';
import {Generator,Projects,History,Info} from './components/Views.js';
/* ---- App ---- */
const NAV=[['dash','Dashboard','dash'],['new','New Project','plus'],['proj','My Projects','folder'],['sk','Sketch to Floor Plan','img'],['hist','Design History','hist'],['set','Settings','set'],['help','Help & Documentation','help']];
function App(){
  const [view,setView]=useState('gen'),[tab,setTab]=useState('props'),[rooms,setRooms]=useState([]),[past,setPast]=useState([]),[fut,setFut]=useState([]); const [theme,setTheme]=useState(
  ()=>localStorage.getItem('floorplan-theme') || 'light'
 );
 useEffect(()=>{
  document.documentElement.setAttribute('data-theme',theme);
  localStorage.setItem('floorplan-theme',theme);
 },[theme]);
 const [sel,setSel]=useState(null),[zoom,setZoom]=useState(1),[pan,setPan]=useState({x:0,y:0}),[saved,setSaved]=useState(true),[toast,setToast]=useState('');
 const [log,setLog]=useState([]);
 const say=m=>{setToast(m);setTimeout(()=>setToast(''),3200)};
 const commit=n=>{setPast([...past,rooms]);setFut([]);setRooms(n);setSaved(false)};
 const upd=(id,pt)=>commit(rooms.map(r=>r.id===id?{...r,...pt}:r));
 const del=id=>{commit(rooms.filter(r=>r.id!==id));setSel(null)};
 const undo=()=>{setFut([rooms,...fut]);setRooms(past[past.length-1]);setPast(past.slice(0,-1));setSaved(false)};
 const redo=()=>{setPast([...past,rooms]);setRooms(fut[0]);setFut(fut.slice(1));setSaved(false)};
 const go=v=>{setView(v==='new'?'gen':v)};
 const addLog=t=>{setLog([{t,when:'Just now',n:1},...log]);say('Logged. No AI backend connected; drawing unchanged.')};
 const zs=z=>setZoom(Math.min(2.5,Math.max(.4,+(zoom+z).toFixed(2))));
 const nav=view==='gen'&&false;
 return h`<div className="app"><aside className="side"><div className="logo"><i><${I} n="grid" s=${16}/></i>AI FloorPlan Studio</div>
 ${NAV.slice(0,6).map(([k,l,i])=>h`<button key=${k} className=${'nav'+((view===k||(k==='new'&&false))?' on':'')} onClick=${()=>go(k)}><${I} n=${i}/>${l}</button>`)}
 <div className="grow"/>${NAV.slice(6).map(([k,l,i])=>h`<button key=${k} className=${'nav'+(view===k?' on':'')} onClick=${()=>go(k)}><${I} n=${i}/>${l}</button>`)}
 <div className="user"><div className="av">RK</div><div><b>R. Kumar</b><div style=${{color:'var(--mut)',fontSize:11}}>Civil Engineer</div></div></div></aside>
 <div className="main"><header className="top"><h1>Residence 30×40 – v3</h1><span className=${'chip'+(saved?' ok':'')}>${saved?'Saved':'Unsaved changes'}</span><span className="chip">Draft</span><div className="grow"/>
  <button className="btn ib" title="Undo" disabled=${!past.length} onClick=${undo}><${I} n="undo"/></button><button className="btn ib" title="Redo" disabled=${!fut.length} onClick=${redo}><${I} n="redo"/></button><span className="sep"/>
  <button className="btn" onClick=${()=>{setSaved(true);say('Saved in this session only. Persistence is not implemented.')}}><${I} n="save"/>Save</button>
<button className="btn" onClick=${()=>setTheme(theme==='light'?'dark':'light')}>
  ${theme==='light'?'🌙 Dark Mode':'☀️ Light Mode'}
</button>
<button className="btn pri" onClick=${()=>{setView('dash');setTab('exp')}}><${I} n="dl"/>Export</button>
<div className="av">RK</div>
</header>
${view==='dash'?h`<div className="ws">
  <div className="cv">
    <${Canvas}
      rooms=${rooms}
      sel=${sel}
      setSel=${setSel}
      zoom=${zoom}
      setZoom=${setZoom}
      pan=${pan}
      setPan=${setPan}
    />
   <div className="hud"> 30′ × 40′ · 1200 sq ft · Scale 1 sq = 1 ft · Drag to pan</div>
   <div className="tools"><button className="btn ib" onClick=${()=>zs(-.1)}><${I} n="minus"/></button><span>${Math.round(zoom*100)}%</span><button className="btn ib" onClick=${()=>zs(.1)}><${I} n="plus"/></button><button className="btn ib" title="Fit" onClick=${()=>{setZoom(1);setPan({x:0,y:0})}}><${I} n="fit"/></button></div>
   ${toast&&h`<div className="toast">${toast}</div>`}</div>
  <aside className="rp"><div className="tabs">${[['props','Properties'],['mod','AI Modify'],['val','Validation'],['exp','Export']].map(([k,l])=>h`<button key=${k} className=${'tab'+(tab===k?' on':'')} onClick=${()=>setTab(k)}>${l}</button>`)}</div>
   ${tab==='props'&&h`<${Props} r=${rooms.find(r=>r.id===sel)} upd=${upd} del=${del}/>`}${tab==='mod'&&h`<${Modify} log=${log} addLog=${addLog}/>`}${tab==='val'&&h`<${Validate} rooms=${rooms}/>`}${tab==='exp'&&h`<${Export} say=${say}/>`}</aside></div>`
   : view==='gen'||view==='sk'?h`<${Generator}
   sketch=${view==='sk'}
   say=${say}
   onGenerated=${(floorPlan)=>{
     const convertedRooms = floorPlan.rooms.map((room,index)=>({
       id: index + 1,
       name: room.name,
       x: room.x,
       y: room.y,
       w: room.width,
       h: room.length,
       type: room.name.toLowerCase().includes('bathroom')
         ? 'bathroom'
         : room.name.toLowerCase().includes('bedroom')
         ? 'bedroom'
         : room.name.toLowerCase().includes('kitchen')
         ? 'kitchen'
         : 'living'
     }));

     setRooms(convertedRooms);
     setSel(null);
     setSaved(false);
     setView('dash');
   }}
/>`
 :view==='set'?h`<${Info} title="Settings" body="Units, grid size and defaults will live here. Not implemented in this prototype."/>`:h`<${Info} title="Help & Documentation" body="Select a room to edit it, drag the canvas to pan, use undo/redo for room edits. AI generation and exports are not yet connected."/>`}
 ${view!=='dash'&&toast&&h`<div className="toast" style=${{position:'fixed'}}>${toast}</div>`}</div></div>`}

export default App;
