import {useState,useMemo,useRef} from 'react';
import {h} from '../h.js';
import {I} from './Icon.js';
import {mk,ROOMS,OPEN,FILL,PW,PL,S,OX,OY,NAVY,area,ft} from '../data/sample.js';
/* ---- Canvas ---- */
function Opening({o}){const X=OX+o.x*S,Y=OY+o.y*S,L=o.l*S,H=o.d==='h';
 const gap=H?[X,Y,X+L,Y]:[X,Y,X,Y+L];
 if(o.t==='w')return h`<g><rect x=${H?X:X-4} y=${H?Y-4:Y} width=${H?L:8} height=${H?8:L} fill="#fff" stroke=${NAVY} strokeWidth="1"/><line x1=${gap[0]} y1=${gap[1]} x2=${gap[2]} y2=${gap[3]} stroke="#5b8def" strokeWidth="1.5"/></g>`;
 const g=h`<line x1=${gap[0]} y1=${gap[1]} x2=${gap[2]} y2=${gap[3]} stroke="#fff" strokeWidth="9"/>`;
 if(o.t==='o')return g;
 const e=H?[X,Y+o.sw*L]:[X+o.sw*L,Y],a=H?[X+L,Y]:[X,Y+L],sw=H?(o.sw>0?1:0):(o.sw>0?0:1);
 return h`<g>${g}<line x1=${X} y1=${Y} x2=${e[0]} y2=${e[1]} stroke=${NAVY} strokeWidth="1.8"/><path d=${`M${a[0]} ${a[1]}A${L} ${L} 0 0 ${sw} ${e[0]} ${e[1]}`} fill="none" stroke="#6b7a95" strokeWidth=".9"/></g>`}
const DimH=({x1,x2,y,label})=>h`<g stroke="#2f6fd6" strokeWidth="1" fill="#2f6fd6"><line x1=${x1} y1=${y} x2=${x2} y2=${y}/><line x1=${x1} y1=${y-5} x2=${x1} y2=${y+5}/><line x1=${x2} y1=${y-5} x2=${x2} y2=${y+5}/><text x=${(x1+x2)/2} y=${y-5} textAnchor="middle" stroke="none" fontSize="10.5" fontWeight="600">${label}</text></g>`;
const DimV=({y1,y2,x,label,right})=>h`<g stroke="var(--ink)" strokeWidth="1" fill="var(--ink)"><line x1=${x} y1=${y1} x2=${x} y2=${y2}/><line x1=${x-5} y1=${y1} x2=${x+5} y2=${y1}/><line x1=${x-5} y1=${y2} x2=${x+5} y2=${y2}/><text transform=${`translate(${x+(right?15:-6)} ${(y1+y2)/2}) rotate(-90)`} textAnchor="middle" stroke="none" fontSize="10.5" fontWeight="600">${label}</text></g>`;
function Canvas({rooms,sel,setSel,zoom,setZoom,pan,setPan}){
 const drag=useRef(null);
 const down=e=>{drag.current={x:e.clientX,y:e.clientY,p:pan,m:false}};
 const move=e=>{const d=drag.current;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>3)d.m=true;if(d.m)setPan({x:d.p.x+dx,y:d.p.y+dy})};
 const up=()=>{const d=drag.current;drag.current=null;if(d&&!d.m)setSel(null)};
 const sr=rooms.find(r=>r.id===sel);
 return h`<svg onMouseDown=${down} onMouseMove=${move} onMouseUp=${up} onMouseLeave=${()=>drag.current=null}>
 <defs><pattern id="g1" width=${S} height=${S} patternUnits="userSpaceOnUse"><path d=${`M${S} 0H0V${S}`} fill="none" stroke="#e9eef4" strokeWidth=".6"/></pattern>
 <pattern id="g5" width=${S*5} height=${S*5} patternUnits="userSpaceOnUse"><rect width=${S*5} height=${S*5} fill="url(#g1)"/><path d=${`M${S*5} 0H0V${S*5}`} fill="none" stroke="#d5dde8" strokeWidth=".8"/></pattern></defs>
 <g transform=${`translate(${pan.x} ${pan.y}) scale(${zoom})`} fontFamily="Inter, Segoe UI, sans-serif">
  <rect x="-3000" y="-3000" width="6000" height="6000" fill="url(#g5)"/>
  <rect x=${OX} y=${OY} width=${PW*S} height=${PL*S} fill="#fff"/>
  ${rooms.map(r=>h`<g key=${r.id} style=${{cursor:'pointer'}} onMouseDown=${e=>e.stopPropagation()} onClick=${e=>{e.stopPropagation();setSel(r.id)}}>
   <rect x=${OX+r.x*S} y=${OY+r.y*S} width=${r.w*S} height=${r.h*S} fill=${sel===r.id?'#dbe8fd':FILL[r.type]||'#f4f7fb'} stroke=${NAVY} strokeWidth="3.5"/>
   <text x=${OX+(r.x+r.w/2)*S} y=${OY+(r.y+r.h/2)*S-4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill=${NAVY}>${r.name.toUpperCase()}</text>
   <text x=${OX+(r.x+r.w/2)*S} y=${OY+(r.y+r.h/2)*S+10} textAnchor="middle" fontSize="10" fill="#51607a">${ft(r.w)} × ${ft(r.h)}</text>
   <text x=${OX+(r.x+r.w/2)*S} y=${OY+(r.y+r.h/2)*S+22} textAnchor="middle" fontSize="9" fill="#8591a8">${area(r)} sq ft</text></g>`)}
  <rect x=${OX} y=${OY} width=${PW*S} height=${PL*S} fill="none" stroke=${NAVY} strokeWidth="8" pointerEvents="none"/>
  ${OPEN.map((o,i)=>h`<${Opening} key=${i} o=${o}/>`)}
  ${sr&&h`<rect x=${OX+sr.x*S} y=${OY+sr.y*S} width=${sr.w*S} height=${sr.h*S} fill="none" stroke="#2f6fd6" strokeWidth="2" strokeDasharray="6 4" pointerEvents="none"/>`}
  <${DimH} x1=${OX} x2=${OX+PW*S} y=${OY-30} label="30'-0\""/><${DimH} x1=${OX} x2=${OX+14*S} y=${OY-14} label="14'"/>
  <${DimV} y1=${OY} y2=${OY+PL*S} x=${OX-30} label="40'-0\""/>
  ${[[0,13],[13,26],[26,40]].map(([a,b])=>h`<${DimV} key=${a} y1=${OY+a*S} y2=${OY+b*S} x=${OX+PW*S+26} right=${true} label=${ft(b-a)}/>`)}
  <g transform=${`translate(${OX+PW*S+80} ${OY+20})`}><circle r="16" fill="none" stroke=${NAVY}/><path d="M0-13 5 6 0 2-5 6z" fill=${NAVY}/><text y="-20" textAnchor="middle" fontSize="10" fontWeight="700" fill=${NAVY}>N</text></g>
  <text x=${OX+PW*S/2} y=${OY+PL*S+26} textAnchor="middle" fontSize="10" fill="#51607a">▲ MAIN ENTRANCE (SOUTH)</text>
  <g transform=${`translate(${OX} ${OY+PL*S+46})`}><rect width=${S*5} height="5" fill=${NAVY}/><rect x=${S*5} width=${S*5} height="5" fill="#fff" stroke=${NAVY}/><text y="17" fontSize="9" fill="#51607a">0</text><text x=${S*5} y="17" fontSize="9" fill="#51607a">5'</text><text x=${S*10} y="17" fontSize="9" fill="#51607a">10'</text></g>
 </g></svg>`}


export {Canvas};
