/* ---- Sample data (feet). Plot 30 x 40, entrance south ---- */
const mk=(id,name,type,x,y,w,h,vent='Natural',floor='Vitrified tile')=>({id,name,type,x,y,w,h,p:{vent,floor,ceil:"10 ft"}});
const ROOMS=[mk('master','Master Bedroom','Bedroom',0,0,14,13),mk('bath1','Attached Bathroom','Bathroom',14,0,6,13,'Natural','Anti-skid tile'),
mk('bed2','Bedroom 2','Bedroom',20,0,10,13),mk('kitchen','Kitchen','Kitchen',0,13,11,13,'Natural','Anti-skid tile'),
mk('dining','Dining Area','Dining',11,13,13,13),mk('bath2','Common Bathroom','Bathroom',24,13,6,8,'Mechanical','Anti-skid tile'),
mk('util','Utility','Utility',24,21,6,5,'Mechanical','Cement'),mk('living','Living Room','Living',0,26,30,14)];
const OPEN=[ // t: d=door w=window o=opening; d: h/v; sw: swing side
{t:'d',x:13,y:40,l:3,d:'h',sw:-1},{t:'d',x:11.2,y:13,l:2.6,d:'h',sw:-1},{t:'d',x:14,y:8,l:2.5,d:'v',sw:1},
{t:'d',x:21,y:13,l:3,d:'h',sw:-1},{t:'d',x:24,y:15,l:2.5,d:'v',sw:1},{t:'o',x:11,y:16,l:4,d:'v'},{t:'o',x:14,y:26,l:6,d:'h'},
{t:'w',x:0,y:4,l:5,d:'v'},{t:'w',x:4,y:0,l:5,d:'h'},{t:'w',x:15,y:0,l:3,d:'h'},{t:'w',x:23,y:0,l:5,d:'h'},
{t:'w',x:0,y:17,l:4,d:'v'},{t:'w',x:3,y:40,l:5,d:'h'},{t:'w',x:22,y:40,l:5,d:'h'}];
const FILL={Bedroom:'#f7f9fc',Bathroom:'#e9f1f8',Kitchen:'#eef4fa',Dining:'#f4f7fb',Living:'#f4f7fb',Utility:'#eff1f4'};
const PW=30,PL=40,S=14,OX=80,OY=70,NAVY='#13203a';
const area=r=>r.w*r.h,ft=n=>`${+n.toFixed(1)}'`;


export {mk,ROOMS,OPEN,FILL,PW,PL,S,OX,OY,NAVY,area,ft};
