import {h} from '../h.js';
/* ---- Lucide-style icons (inline paths) ---- */
const P={dash:"M3 3h7v9H3z|M14 3h7v5h-7z|M14 12h7v9h-7z|M3 16h7v5H3z",plus:"M5 12h14|M12 5v14",minus:"M5 12h14",
folder:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z",
spark:"m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z",
img:"M3 3h18v18H3z|m21 15-5-5L5 21|M9 8h.01",hist:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.7 2.7L3 8|M3 3v5h5|M12 7v5l4 2",
set:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6|M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
help:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20|M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3|M12 17h.01",
undo:"M9 14 4 9l5-5|M4 9h10.5a5.5 5.5 0 0 1 0 11H11",redo:"m15 14 5-5-5-5|M20 9H9.5a5.5 5.5 0 0 0 0 11H13",
save:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z|M17 21v-7H7v7|M7 3v5h8",
dl:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|m7 10 5 5 5-5|M12 15V3",ul:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|m17 8-5-5-5 5|M12 3v12",
trash:"M3 6h18|M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6|M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
fit:"M8 3H5a2 2 0 0 0-2 2v3|M21 8V5a2 2 0 0 0-2-2h-3|M3 16v3a2 2 0 0 0 2 2h3|M16 21h3a2 2 0 0 0 2-2v-3",
ok:"M20 6 9 17l-5-5",warn:"m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3|M12 9v4|M12 17h.01",
grid:"M3 3h18v18H3z|M3 9h18|M3 15h18|M9 3v18|M15 3v18"};
const I=({n,s=16})=>h`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">${P[n].split('|').map((d,i)=>h`<path key=${i} d=${d}/>`)}</svg>`;


export {I,P};
