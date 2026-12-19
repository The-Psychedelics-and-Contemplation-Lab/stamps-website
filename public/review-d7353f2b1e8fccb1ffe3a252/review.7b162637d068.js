(function(){
"use strict";
const chapters=[[0,"2026: Year in Review"],[7.2,"Round 1 · Panel"],[16.8,"Your Words"],[26.4,"Analysis"],[36,"Categories"],[45.6,"Round 2 · Guidelines"],[60,"Round 3 · Individual Item Rating"],[69.6,"Overall Scores"],[79.2,"Comments"],[88.8,"Subgroup Analyses of Scores"],[100.8,"77 Items Return for Rating in Round 4"],[110.4,"New: Item Definitions"],[122.4,"New: Links to Existing Instruments"],[134.4,"Trial Registrations"],[148.8,"Where StaMPS Stands"],[160.8,"In the Final Round"],[172.8,"Thank You"]];
const canvas=document.getElementById('screen'),g=canvas.getContext('2d',{alpha:false});
const marks=['data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJodWQtbG9nby1zdmciIHZpZXdCb3g9IjAgMCAyNTAgNzQiIHJvbGU9ImltZyIgYXJpYS1sYWJlbD0iTWNHaWxsIFVuaXZlcnNpdHkiPgogICAgICAgICAgICAgICAgPCEtLSBIZXJhbGRpYyBTaGllbGQgLS0+CiAgICAgICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0LDQpIj4KICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTIsNyBRMjYsMCA1MCw3IEw1MCwzMCBDNTAsNDkgMzgsNjAgMjYsNjYgQzE0LDYwIDIsNDkgMiwzMCBaIiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiNkMDJiMjgiIHN0cm9rZS13aWR0aD0iMS42Ii8+CiAgICAgICAgICAgICAgICAgIDwhLS0gUmVkIGluZGVudGVkIGNoaWVmIC0tPgogICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMiw3IFEyNiwwIDUwLDcgTDUwLDI3IEw0MSwxOSBMMzMsMjcgTDI2LDE5IEwxOSwyNyBMMTEsMTkgTDIsMjcgWiIgZmlsbD0iI2QwMmIyOCIvPgogICAgICAgICAgICAgICAgICA8IS0tIExlZnQgY3Jvd24gLS0+CiAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03LDE2IEw2LDEwIEw5LjUsMTMgTDEyLDkgTDE0LjUsMTMgTDE4LDEwIEwxNywxNiBaIiBmaWxsPSIjZmZmZmZmIi8+CiAgICAgICAgICAgICAgICAgIDwhLS0gUmlnaHQgY3Jvd24gLS0+CiAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0zNSwxNiBMMzQsMTAgTDM3LjUsMTMgTDQwLDkgTDQyLjUsMTMgTDQ2LDEwIEw0NSwxNiBaIiBmaWxsPSIjZmZmZmZmIi8+CiAgICAgICAgICAgICAgICAgIDwhLS0gT3BlbiBib29rIC0tPgogICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMjAsNiBMMjYsNy41IEwzMiw2IEwzMiwxNi41IEwyNiwxOCBMMjAsMTYuNSBaIiBmaWxsPSIjZmZmZmZmIi8+CiAgICAgICAgICAgICAgICAgIDxsaW5lIHgxPSIyNiIgeTE9IjcuNSIgeDI9IjI2IiB5Mj0iMTgiIHN0cm9rZT0iI2QwMmIyOCIgc3Ryb2tlLXdpZHRoPSIwLjkiLz4KICAgICAgICAgICAgICAgICAgPGxpbmUgeDE9IjIxLjUiIHkxPSI5LjUiIHgyPSIyNC42IiB5Mj0iMTAuMiIgc3Ryb2tlPSIjZDAyYjI4IiBzdHJva2Utd2lkdGg9IjAuNyIvPgogICAgICAgICAgICAgICAgICA8bGluZSB4MT0iMjEuNSIgeTE9IjEyIiB4Mj0iMjQuNiIgeTI9IjEyLjciIHN0cm9rZT0iI2QwMmIyOCIgc3Ryb2tlLXdpZHRoPSIwLjciLz4KICAgICAgICAgICAgICAgICAgPGxpbmUgeDE9IjI3LjQiIHkxPSIxMC4yIiB4Mj0iMzAuNSIgeTI9IjkuNSIgc3Ryb2tlPSIjZDAyYjI4IiBzdHJva2Utd2lkdGg9IjAuNyIvPgogICAgICAgICAgICAgICAgICA8bGluZSB4MT0iMjcuNCIgeTE9IjEyLjciIHgyPSIzMC41IiB5Mj0iMTIiIHN0cm9rZT0iI2QwMmIyOCIgc3Ryb2tlLXdpZHRoPSIwLjciLz4KICAgICAgICAgICAgICAgICAgPCEtLSBUaHJlZSByZWQgbWFydGxldHMgLS0+CiAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMSwzNCBDMTEsMzAgMTUsMzAgMTYsMzIgQzE4LDMyIDIxLDM0IDIyLDM3IEMyMCwzOSAxNiw0MCAxMywzOSBDMTEsMzggMTAsMzYgMTEsMzQgWiIgZmlsbD0iI2QwMmIyOCIvPgogICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMzAsMzQgQzMwLDMwIDM0LDMwIDM1LDMyIEMzNywzMiA0MCwzNCA0MSwzNyBDMzksMzkgMzUsNDAgMzIsMzkgQzMwLDM4IDI5LDM2IDMwLDM0IFoiIGZpbGw9IiNkMDJiMjgiLz4KICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTIwLjUsNDggQzIwLjUsNDQgMjQuNSw0NCAyNS41LDQ2IEMyNy41LDQ2IDMwLjUsNDggMzEuNSw1MSBDMjkuNSw1MyAyNS41LDU0IDIyLjUsNTMgQzIwLjUsNTIgMTkuNSw1MCAyMC41LDQ4IFoiIGZpbGw9IiNkMDJiMjgiLz4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgICAgIDwhLS0gTWNHaWxsIFNlcmlmIFdvcmRtYXJrIC0tPgogICAgICAgICAgICAgICAgPHRleHQgeD0iNjYiIHk9IjQ1IiBmb250LWZhbWlseT0iJ1NvdXJjZSBTZXJpZiA0JywgR2VvcmdpYSwgc2VyaWYiIGZvbnQtc2l6ZT0iNDEiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiNkMDJiMjgiIGxldHRlci1zcGFjaW5nPSItMC41Ij5NY0dpbGw8L3RleHQ+CiAgICAgICAgICAgICAgICA8dGV4dCB4PSI2OCIgeT0iNjQiIGZvbnQtZmFtaWx5PSInU291cmNlIFNlcmlmIDQnLCBHZW9yZ2lhLCBzZXJpZiIgZm9udC1zaXplPSIxMy41IiBmb250LXdlaWdodD0iNDAwIiBmaWxsPSIjZDAyYjI4IiBsZXR0ZXItc3BhY2luZz0iNS41Ij5VTklWRVJTSVRZPC90ZXh0PgogICAgICAgICAgICAgIDwvc3ZnPg==', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJodWQtbG9nby1zdmciIHZpZXdCb3g9IjAgMCAyNjQgNzQiIHJvbGU9ImltZyIgYXJpYS1sYWJlbD0iUHN5Y2hlZGVsaWMgTWVudGFsIEhlYWx0aCBBY2Nlc3MgQWxsaWFuY2UiPgogICAgICAgICAgICAgICAgPCEtLSBXaW5nZWQgRW1ibGVtIC0tPgogICAgICAgICAgICAgICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMywzKSI+CiAgICAgICAgICAgICAgICAgIDwhLS0gTGVmdCB0ZXJyYWNvdHRhLW9yYW5nZSB3aW5nIHN3ZWVwaW5nIGRvd24tcmlnaHQgLS0+CiAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik00LDYgQzIsMzAgMTQsNTAgMzgsNjAgQzQ4LDY0IDU2LDY0IDYwLDYwIEM2Miw1NyA1Nyw1MyA0Nyw1MiBDMzIsNTAgMTgsMzYgMTAsMTMgQzgsOCA1LDUgNCw2IFoiIGZpbGw9IiNjNzU1MjYiIHN0cm9rZT0iIzhjMzkxNyIgc3Ryb2tlLXdpZHRoPSIwLjgiLz4KICAgICAgICAgICAgICAgICAgPCEtLSBSaWdodCBuYXZ5IHdpbmcgc3dlZXBpbmcgZG93bi1sZWZ0IC0tPgogICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNjIsNiBDNjQsMzAgNTIsNTAgMjgsNjAgQzE4LDY0IDEwLDY0IDYsNjAgQzQsNTcgOSw1MyAxOSw1MiBDMzQsNTAgNDgsMzYgNTYsMTMgQzU4LDggNjEsNSA2Miw2IFoiIGZpbGw9IiMyYzQ2NjgiIHN0cm9rZT0iIzFkMzE0YSIgc3Ryb2tlLXdpZHRoPSIwLjgiLz4KICAgICAgICAgICAgICAgICAgPCEtLSBDcm9zc2luZyBoaWdobGlnaHQgYmFuZCAtLT4KICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTIzLDQ2IEMyOSw0OSAzNiw1MiA0Myw1MyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYzc1NTI2IiBzdHJva2Utd2lkdGg9IjMuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgICAgICAgICAgICAgICAgIDwhLS0gUE1IQSBBTExJQU5DRSB0dWNrZWQgaW4gdXBwZXIgViAtLT4KICAgICAgICAgICAgICAgICAgPHRleHQgeD0iMzMiIHk9IjEzLjUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2M3NTUyNiIgbGV0dGVyLXNwYWNpbmc9IjAuNCI+UE1IQTwvdGV4dD4KICAgICAgICAgICAgICAgICAgPHRleHQgeD0iMzMiIHk9IjIzLjUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI2LjQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZpbGw9IiNjNzU1MjYiIGxldHRlci1zcGFjaW5nPSIwLjkiPkFMTElBTkNFPC90ZXh0PgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPCEtLSBTdGFja2VkIFdvcmRtYXJrIC0tPgogICAgICAgICAgICAgICAgPGcgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iNjAwIiBmb250LXNpemU9IjE0LjUiIGZpbGw9IiMyYzQ2NjgiIGxldHRlci1zcGFjaW5nPSIwLjYiPgogICAgICAgICAgICAgICAgICA8dGV4dCB4PSI4MCIgeT0iMjYiPlBTWUNIRURFTElDPC90ZXh0PgogICAgICAgICAgICAgICAgICA8dGV4dCB4PSI4MCIgeT0iNDQiPk1FTlRBTCBIRUFMVEg8L3RleHQ+CiAgICAgICAgICAgICAgICAgIDx0ZXh0IHg9IjgwIiB5PSI2MiI+QUNDRVNTIEFMTElBTkNFPC90ZXh0PgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgIDwvc3ZnPg=='].map(src=>{let i=new Image;i.src=src;return i});
const PI=Math.PI,TAU=2*PI,{sin,cos,sqrt,abs,min,max,pow,floor,round}=Math;
const ink='#101b38',white='#fff8e9',sky='#a9c2dc',sea='#85ebd8',gold='#ffbd83',pink='#ffa8b0',iris='#b4acff',emerald='#006b67',brick='#a9422b',mute='#495971';
const colors=[sea,gold,iris,pink,'#83c5ff','#f8df85','#ed9ce2','#aeebae'];
const names=['Intervention|characteristics','Baseline|assessment','Intervention integrity|and safety','Outcomes','Participant|characteristics','Mindset','Treatment experiences|and process','Research methods|and implementation'];
const terms=['safety','mindset','health','dosing','care','setting','outcomes','risk','access','treatment','experience','protocol','harms','support','well-being','engagement','adherence','delivery','history','assessment','expectations','intervention','participants','facilitators'];
const clip=x=>min(1,max(0,x)),mix=(a,b,f)=>a+(b-a)*f,sm=(a,b,t)=>{let u=clip((t-a)/(b-a));return u*u*(3-2*u)},ease=t=>1-pow(1-clip(t),3);
let seed=10429;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const dots=arr(2200,i=>({a:rand()*TAU,r:rand(),s:rand(),u:rand(),v:rand(),k:rand(),id:i}));
const A=(a,fn)=>{if(a<=0)return;g.save();g.globalAlpha*=clip(a);fn();g.restore()};
function move(x,y,r,f,fn){g.save();g.translate(x,y);g.rotate(r);g.scale(f,f);fn();g.restore()}
function rounded(x,y,w,h,r){
if(g.roundRect){g.roundRect(x,y,w,h,r);return}
r=Math.min(r,w/2,h/2);g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()
}
function rect(x,y,w,h,c,r=0){g.fillStyle=c;if(!r)g.fillRect(x,y,w,h);else{g.beginPath();rounded(x,y,w,h,r);g.fill()}}
function line(x,y,X,Y,c,w=1,a=1){let b=g.globalAlpha;g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.globalAlpha=b}
function dot(x,y,r,c,a=1){if(r<=0||a<=0)return;let b=g.globalAlpha;g.globalAlpha*=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=b}
function ring(x,y,r,c,w=1,a=1,start=0,end=TAU){if(r<=0)return;A(a,()=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,start,end);g.stroke()})}
function path(points,c,w=1,a=1){A(a,()=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()})}
function txt(s,x,y,z,c=white,type='r',align='left',ls=0,width=1500){
g.font=(type==='i'?'italic ':type==='b'?'600 ':'400 ')+z+'px '+(['i','s'].includes(type)?'Georgia,serif':'"Segoe UI",Arial,sans-serif');
g.fillStyle=c;g.textAlign=align;g.textBaseline='alphabetic';g.letterSpacing=ls+'px';g.fillText(s,x,y,width);
}
const title=(s,x,y,z,c=white,align='left',w=1440)=>txt(s,x,y,z,c,'s',align,-z*.042,w);
const label=(s,x,y,c=sea,align='left',z=21)=>txt(s.toUpperCase().replace(/STAMPS/g,'StaMPS'),x,y,z,c,'b',align,3);
function lines(ss,x,y,z=36,c=white,d=1.39,align='left',ty='r',w=1440){ss.split('|').forEach((s,i)=>txt(s,x,y+z*d*i,z,c,ty,align,0,w))}
function appear(t,fn,d=.77,dist=22){let a=ease(t/d);A(a,()=>{g.translate(0,(1-a)*dist);fn()})}
function glow(x,y,r,c,a){A(a,()=>{let k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,c);k.addColorStop(1,c+'00');rect(x-r,y-r,r*2,r*2,k)})}
function layer(w,h,fn){let l=document.createElement('canvas');l.width=w;l.height=h;let c=l.getContext('2d');fn(c);return l}
const bg=[];
let fillPaper;
function back(i,partial=false){
if(i===1&&fillPaper){if(!partial)while(fillPaper)fillPaper();return bg[i]}
if(bg[i])return bg[i];
if(i===1&&!bg[0])back(0);
const light=i===1;
return bg[i]=layer(1920,1080,c=>{
c.scale(1.2,1.2);let f=c.createLinearGradient(0,0,1550,850);
(light?['#fff9eb','#f5f2e9','#e4eee9']:['#090f22','#101936','#0b1b2d']).forEach((p,i)=>f.addColorStop(i/2,p));c.fillStyle=f;c.fillRect(0,0,1600,900);
let m=c.createRadialGradient(1140,390,10,1140,390,780);m.addColorStop(0,light?'#ffe4cb88':'#25477877');m.addColorStop(1,'#30659000');c.fillStyle=m;c.fillRect(0,0,1600,900);
let dat=c.getImageData(0,0,1920,1080),buf=dat.data;
let z=seed,offset=0;
function texture(){
const limit=partial?min(buf.length,offset+230400):buf.length;
for(let i=offset;i<limit;i+=4){let a=(z=z*16807%2147483647)/2147483647,b=(z=z*16807%2147483647)/2147483647,v=(a+b-1)*(light?6:5);buf[i]+=v;buf[i+1]+=v;buf[i+2]+=v}
offset=limit;
if(offset===buf.length){seed=z;c.putImageData(dat,0,0);fillPaper=null}
}
if(partial)fillPaper=texture;else texture();
});
}
function lastBy(list,t){let i=list.length-1;while(i>0&&list[i]>t)i--;return i}
const cueTimes=chapters.map(c=>c[0]);
const chapterAt=t=>lastBy(cueTimes,t);
function header(ch,t,l=false){
let c=l?ink:white,accent=l?emerald:sea;
title('StaMPS',84,82,41,c);line(272,53,272,84,c,1,.4);label(ch,305,81,accent,'left',33);
for(let k=0;k<4;k++){let on=t>=[7.2,45.6,60,160.8][k];let x=1316+k*63;
if(k<3)line(x+8,69,x+55,69,c,1,.34);
if(on)dot(x,69,6,accent);else ring(x,69,6,c,1.5,.55)}
}
const palettes=[['77e8d7','bcb0ff','ffa8b0','ffc38c','f5e7ac','90d6ff','fff8e9'],['15887f','315790','d55836','ca8038','6a5599','0a6f73','101b38']].map(p=>p.map(h=>parseInt(h,16)));
const phase=arr(76,i=>TAU*(i/75)),radii=phase.map(v=>.50+.31*cos(v)),turnBase=phase.map(v=>.78*sin(v));
const bend=new Float64Array(76),px=new Float64Array(76),py=new Float64Array(76);
let gpu;
function createGPU(){
const c=document.createElement('canvas');
c.width=c.height=1088;
const gl=c.getContext('webgl2',{antialias:false,depth:false,failIfMajorPerformanceCaveat:true});
if(!gl)return null;
const prog=gl.createProgram();
function shader(type,s){
const sh=gl.createShader(type);
gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+s);
gl.compileShader(sh);gl.attachShader(prog,sh);gl.deleteShader(sh)
}
shader(gl.VERTEX_SHADER,`
uniform float t,R,opacity;
uniform vec3 ink[7];
out vec2 local;
flat out vec4 tint;
flat out float radius;
flat out float width;
const float tau=6.28318530718;
vec2 pointAt(float p,float i){
float v=i*(tau/75.);
float a=p+.78*sin(v)+.37*cos(v*2.+t*.34)+.24*sin(5.*p+t*.37)+t*.048;
float d=R*(.5+.31*cos(v)+.15*sin(p*5.+v+t*.39)+.06*cos(v*3.+p*3.));
return d*vec2(cos(a),sin(a));
}
void main(){
int j=gl_InstanceID/152;
int i=gl_InstanceID%152;
float p=float(j)*(tau/84.)+t*.021;
int index=int(mod(float(j)/14.+.45,6.));
vec2 uv=vec2((gl_VertexID&1)==0?-1.:1.,gl_VertexID<2?-1.:1.);
vec2 at;
width=0.;
if(i<76){
float q=.5+.5*sin(6.*p+float(i)*(tau*2./75.)-t*.7);
tint=vec4(ink[index],.34+.61*q);
radius=(.78+2.02*q)*R/380.;
local=uv*(radius+1.);
at=pointAt(p,float(i))+local;
}else if(i<151){
float k=float(i-76);
vec2 a=pointAt(p,k),b=pointAt(p,k+1.),d=b-a;
width=length(d)*.5;
vec2 dir=d/max(.0001,width*2.);
tint=vec4(ink[index],opacity);radius=.6;
local=uv*vec2(width+1.6,1.6);
at=.5*(a+b)+dir*local.x+vec2(-dir.y,dir.x)*local.y;
}else{
float k=mod(-16.*t-float(j)*7.,75.);
tint=vec4(ink[6],.88);radius=3.72;
local=uv*4.72;
at=mix(pointAt(p,floor(k)),pointAt(p,floor(k)+1.),fract(k))+local;
}
gl_Position=vec4(at/vec2(544.,-544.),0.,1.);
}`);
shader(gl.FRAGMENT_SHADER,`
in vec2 local;
flat in vec4 tint;
flat in float radius;
flat in float width;
out vec4 color;
void main(){
float d=length(vec2(max(0.,abs(local.x)-width),local.y));
float a=tint.a*clamp(radius+.5-d,0.,1.);
color=vec4(tint.rgb*a,a);
}`);
gl.linkProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null;
gl.useProgram(prog);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const loc=n=>gl.getUniformLocation(prog,n);
const tm=loc('t'),rad=loc('R'),alpha=loc('opacity'),inks=loc('ink[0]');
const rgb=palettes.map(p=>new Float32Array(p.flatMap(n=>[n>>16,n>>8&255,n&255]).map(n=>n/255)));
c.addEventListener('webglcontextlost',()=>{gpu=null});
return (t,r,x,y,light)=>{
if(gl.isContextLost())return false;
gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(tm,t);gl.uniform1f(rad,r);gl.uniform1f(alpha,light?.18:.24);
gl.uniform3fv(inks,rgb[+light]);
gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,84*152);
g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,round(x*1.2)-544,round(y*1.2)-544);g.restore();return true
}
}
let raster;
function makeRose(size){
const tile=document.createElement('canvas');tile.width=tile.height=size;
const c=tile.getContext('2d',{willReadFrequently:true});
const image=c.createImageData(size,size),buf=image.data;
const stride=4*size;
let red=0,green=0,blue=0;
function color(n){red=n>>16;green=n>>8&255;blue=n&255}
function blend(k,a){
const old=buf[k+3];
if(!old||a>=1){
buf[k]=red;buf[k+1]=green;buf[k+2]=blue;buf[k+3]=255*a;return
}
const dst=old*(1-a),src=a*255,f=src/(src+dst);
buf[k]+=(red-buf[k])*f;buf[k+1]+=(green-buf[k+1])*f;buf[k+2]+=(blue-buf[k+2])*f;buf[k+3]=src+dst
}
function circle(x,y,r,a){
const extent=r+.5,r2=extent*extent,inner=(r-.5)*(r-.5);
const left=Math.ceil(x-extent),right=floor(x+extent),bottom=floor(y+extent);
for(let j=Math.ceil(y-extent);j<=bottom;j++){
const dv=(j-y)*(j-y);
let k=j*stride+left*4;
for(let i=left;i<=right;i++,k+=4){
const ds=(i-x)*(i-x)+dv;
if(ds<r2)blend(k,ds<=inner?a:a*(extent-sqrt(ds)))
}
}
}
function thread(x0,y0,x1,y1,a){
let dx=x1-x0,dy=y1-y0;
const vert=abs(dy)>abs(dx);
let x=vert?y0:x0,y=vert?x0:y0,u=vert?y1:x1,v=vert?x1:y1;
if(u<x){const z=x;x=u;u=z;y=v}
if(u===x)return;
const grad=vert?dx/dy:dy/dx,w=1.2*sqrt(1+grad*grad),speed=vert?stride:4,step=vert?4:stride;
const i0=Math.ceil(x);
let q=y+(i0-x)*grad;
for(let i=i0;i<u;i++,q+=grad){
const j=floor(q),d=q-j,k=i*speed+j*step;
const f=.5*(w-1);
if(d<f)blend(k-step,a*(f-d));
blend(k,a*min(1,1+f-d));blend(k+step,a*min(1,d+f));
if(d>1-f)blend(k+step*2,a*(d+f-1))
}
}
return {size,tile,color,circle,thread,clear(){buf.fill(0)},finish(){c.putImageData(image,0,0)}}
}
function rosette(t,x,y,r,light=false){
const palette=palettes[+light],size=light?704:1088;
const mid=size/2-.5,rr=r*1.2;
glow(x,y,r*1.22,light?'#d1e1cc':'#4052be',.17);
if(gpu&&gpu(t,rr,x,y,light))return;
if(!raster||raster.size!==size)raster=makeRose(size);
const {color,circle,thread}=raster;
const peak=16*t,ratio=rr/380,spin=t*.048;
for(let i=0;i<76;i++)bend[i]=turnBase[i]+.37*cos(phase[i]*2+t*.34);
raster.clear();
for(let j=0;j<84;j++){
const p=j*TAU/84+t*.021,col=palette[floor((j/84*6+.45)%6)],offset=p+.24*sin(5*p+t*.37)+spin;
const q0=p*6-t*.7,p5=5*p+.39*t;
color(col);
for(let i=0;i<76;i++){
const v=phase[i],ang=offset+bend[i],d=rr*(radii[i]+.15*sin(p5+v)+.06*cos(v*3+p*3));
const X=px[i]=mid+d*cos(ang),Y=py[i]=mid+d*sin(ang),q=.5+.5*sin(q0+v*2);
circle(X,Y,(.78+2.02*q)*ratio,.34+.61*q)
}
for(let i=1;i<76;i++)thread(px[i-1],py[i-1],px[i],py[i],light?.18:.24);
const n=(75-((peak+j*7)%75))%75,k=floor(n),u=n-k;
color(palette[6]);circle(mix(px[k],px[k+1],u),mix(py[k],py[k+1],u),3.72,.88)
}
raster.finish();
g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(raster.tile,round(x*1.2)-size/2,round(y*1.2)-size/2);g.restore()
}
const cloudWords=[],mainWords=['mindset','outcomes','well-being','access','assessment','treatment','safety','care','experience','protocol','health','support','risk'];
function cloudWord(i){
if(cloudWords[i])return cloudWords[i];
const main=i%7===0,text=main?mainWords[i/7]:terms[i%terms.length],size=main?32:16+dots[i].v*7;
const scale=2,font=(i%3?'':'italic ')+(size*scale)+'px Georgia,serif';
g.save();g.font=font;g.letterSpacing='0px';const w=Math.ceil(g.measureText(text).width/2)+25;g.restore();
const h=Math.ceil(size*scale)+14,ht=h+Math.ceil(size*scale*.32)+14;
const tile=layer(2*w,ht,c=>{
c.font=font;c.fillStyle=main?white:colors[i%8];c.textAlign='center';c.textBaseline='alphabetic';
c.shadowColor=ink;c.shadowBlur=8;c.fillText(text,w,h)
});
return cloudWords[i]={tile,w,h,ht}
}
function drawWord(i,scale){
const {tile,w,h,ht}=cloudWord(i);
g.drawImage(tile,-w*scale/2,-h*scale/2,w*scale,ht*scale/2)
}
function intro(t){
rosette(t,1175,446,392+14*sin(t*.6));
label('2026: YEAR IN REVIEW',95,158,gold,'left',37);
title('StaMPS',84,368,178);
lines('Standardizing Measures in|Psychedelic Science',95,463,50,white,1.21,'left','r',688);
line(96,600,96+600*ease((t+.5)/1.8),600,sea,2,.78);
appear(t-.43,()=>txt('Three rounds done, one to go.',93,680,43,sea,'i'));
txt('S de la Salle, E Irvine, A Lehmann, D Menashi, KT Greenway',95,824,24,sky);
}
const itemData={"music":[0.76,0.02],"groups":[[[1,0,0,0,1],[2,0,0,0,1],[3,0,1,0,1],[4,1,1,0,1],[5,1,1,0,1],[6,1,1,0,1],[7,1,1,0,0],[8,0,1,0,1],[9,0,1,0,1],[10,0,1,0,1],[11,0,1,0,1],[12,0,2,0,1],[13,0,2,0,1],[14,0,2,0,1],[15,0,2,0,1],[16,0,2,0,1],[17,0,2,1,0],[18,0,2,0,1],[19,0,2,0,1],[20,0,2,0,1],[21,0,2,1,0],[22,0,2,0,1],[23,0,2,1,0],[24,0,2,1,0],[25,0,2,0,1],[26,1,2,0,1],[27,1,2,1,0],[28,0,3,0,1],[29,1,3,0,1],[30,1,3,0,1],[31,1,3,0,1],[32,1,3,0,1],[33,1,3,0,1],[34,1,3,1,0],[35,1,3,0,0],[36,1,3,1,0],[37,1,3,1,0],[38,0,3,0,1],[39,1,3,0,1],[40,0,3,0,0],[41,1,3,0,0],[42,1,3,0,0],[43,1,3,0,0],[44,1,3,0,0],[45,1,3,0,0],[46,0,4,0,1],[47,1,4,0,1],[48,1,4,1,0],[49,0,4,0,1],[50,1,4,1,0],[51,1,4,1,0],[52,1,4,0,0],[53,1,4,0,0],[54,0,4,0,1],[55,1,4,1,0],[56,1,4,1,0],[57,1,4,0,0],[58,0,4,0,0],[59,0,4,0,0],[60,0,4,0,1],[61,0,5,0,1],[62,0,5,0,1],[63,0,5,0,1],[64,0,5,0,1],[65,0,5,0,1],[66,0,5,0,1]],[[113,0,0,0,1],[114,1,0,0,1],[115,1,0,0,1],[116,1,0,0,1],[117,2,0,0,1],[118,2,0,0,1],[119,2,0,0,1],[120,2,0,0,1],[121,2,0,1,0],[122,2,0,0,1],[123,2,0,0,1],[124,2,0,0,1],[125,1,0,0,1],[126,2,0,1,0],[127,2,0,0,1],[128,2,0,0,1],[129,2,0,0,1],[130,2,0,0,1],[131,0,0,0,1],[132,1,0,0,1],[133,1,0,0,1],[134,2,0,0,1],[135,2,0,0,1],[136,2,0,0,1],[137,2,0,0,1],[138,2,0,0,1],[139,2,0,0,1],[140,2,0,0,1],[141,2,0,0,1],[142,1,0,0,0],[143,0,0,0,1],[144,1,0,1,0],[145,1,0,0,1],[146,1,0,0,1],[147,1,0,1,0],[148,0,1,0,1],[149,0,1,1,0],[150,0,1,0,1],[151,0,1,0,1],[152,0,1,0,1],[153,1,1,0,0],[154,1,1,0,0],[155,1,1,0,0],[156,1,1,0,0],[157,0,1,0,1],[158,1,1,0,1],[159,1,1,1,0],[160,1,1,0,1],[161,2,1,0,1],[162,2,1,0,1],[163,2,1,0,1],[164,2,1,0,1],[165,2,1,1,0],[166,1,1,1,0],[167,0,1,0,1],[168,1,1,0,1],[169,1,1,1,0],[170,0,1,1,0],[171,1,1,0,0],[172,0,2,0,1],[173,1,2,0,1],[174,2,2,0,1],[175,2,2,1,0],[176,1,2,1,0],[177,1,2,0,1],[178,1,2,0,1],[179,0,2,1,0],[180,1,2,1,0],[181,2,2,0,0],[182,0,2,0,1]],[[197,0,0,0,1],[198,1,0,0,1],[199,1,0,0,1],[200,0,0,0,1],[201,0,0,0,1],[202,1,0,0,1],[203,1,0,0,1],[204,1,0,0,1],[205,0,0,0,1],[206,0,0,0,1],[207,0,0,0,1],[208,0,0,0,1],[209,0,1,0,1],[210,1,1,0,1],[211,1,1,0,1],[212,1,1,0,1],[213,1,1,0,0],[214,1,1,0,0],[215,1,1,0,0],[216,1,1,0,0],[217,1,1,0,1],[218,0,1,0,1],[219,1,1,0,1],[220,1,1,0,1],[221,1,1,0,1],[222,1,1,0,1],[223,0,2,0,1],[224,1,2,0,1],[225,1,2,0,1],[226,0,2,0,1],[227,1,2,0,1],[228,2,2,0,1],[229,2,2,0,0],[230,2,2,0,0],[231,2,2,0,0],[232,2,2,0,0],[233,2,2,0,0],[234,2,2,0,0],[235,1,2,0,1],[236,2,2,0,0],[237,2,2,0,0],[238,2,2,0,0],[239,2,2,0,0],[240,2,2,0,0],[241,2,2,0,0],[242,2,2,0,1],[243,2,2,0,1],[244,2,2,0,1],[245,2,2,0,1],[246,0,2,0,1],[247,1,2,0,1],[248,1,2,0,0],[249,1,2,0,0],[250,1,2,0,0],[251,1,2,0,0],[252,1,2,0,0],[253,1,2,0,0],[254,1,2,0,0],[255,1,2,0,1],[256,1,2,0,0],[257,1,2,0,0],[258,0,2,0,1],[259,1,2,0,1],[260,1,2,0,1],[261,1,2,0,0],[262,1,2,0,0],[263,1,2,0,0],[264,0,2,0,1],[265,1,2,0,1],[266,1,2,0,1],[267,1,2,0,0],[268,1,2,0,1],[269,1,2,0,0],[270,1,2,0,0],[271,1,2,0,1]],[[304,0,0,0,1],[305,1,0,0,1],[306,1,0,0,1],[307,1,0,0,1],[308,2,0,0,1],[309,2,0,1,0],[310,2,0,1,0],[311,0,0,0,1],[312,1,0,1,0],[313,0,0,1,0],[314,0,0,1,0],[315,0,0,1,0],[316,0,0,1,0],[317,0,0,0,0],[318,0,0,0,0],[319,0,0,0,0],[320,0,0,0,0],[321,0,0,0,0],[322,0,0,0,0],[323,1,0,0,0],[324,0,0,0,0],[325,0,0,0,0],[326,0,0,0,0],[327,0,0,0,0],[328,0,0,0,0],[329,0,0,0,0],[330,0,0,0,0],[331,0,0,0,0],[332,0,0,0,0],[333,0,0,0,0],[334,0,0,0,0],[335,0,0,0,0],[336,0,0,0,0],[337,0,0,0,0],[338,0,0,0,0],[339,0,0,0,0],[340,0,0,0,0],[341,0,1,1,0],[342,1,1,1,0],[343,0,1,1,0],[344,0,1,1,0],[345,0,1,1,0],[346,1,1,1,0],[347,1,1,0,0],[348,1,1,0,0],[349,0,1,1,0],[350,1,1,1,0],[351,1,1,0,0],[352,1,1,0,0],[353,1,1,0,0],[354,0,1,0,0],[355,0,1,0,0],[356,1,1,0,0],[357,1,1,0,0],[358,1,1,0,0],[359,0,2,0,1],[360,0,2,0,1],[361,0,2,0,1],[362,0,2,1,0],[363,0,2,1,0],[364,0,2,1,0],[365,0,3,0,1],[366,0,3,1,0],[367,0,3,1,0],[368,0,3,0,0],[369,0,3,0,0],[370,0,3,0,0],[371,0,3,0,0],[372,0,3,0,0],[373,0,3,0,0],[374,0,3,0,0],[375,0,4,0,0],[376,0,4,0,0],[377,0,4,0,0],[378,0,4,0,0]],[[67,0,0,0,1],[68,0,0,0,1],[69,0,0,0,1],[70,0,0,0,0],[71,0,0,0,1],[72,0,0,0,0],[73,0,0,1,0],[74,0,0,0,0],[75,0,0,0,0],[76,0,0,0,0],[77,0,0,1,0],[78,0,0,1,0],[79,0,0,1,0],[80,0,0,1,0],[81,0,1,1,0],[82,0,1,0,0],[83,0,1,0,0],[84,0,1,0,0],[85,0,1,0,0],[86,0,1,1,0],[87,1,1,0,0],[88,1,1,0,0],[89,1,1,0,0],[90,0,1,1,0],[91,1,1,1,0],[92,1,1,1,0],[93,1,1,0,0],[94,0,2,0,1],[95,0,2,1,0],[96,1,2,0,0],[97,0,2,0,1],[98,0,2,0,0],[99,1,2,0,0],[100,1,2,0,0],[101,1,2,0,0],[102,0,3,0,1],[103,0,3,1,0],[104,0,3,0,0],[105,0,3,0,0],[106,0,3,1,0],[107,0,3,0,0],[108,0,3,0,0],[109,0,3,0,0],[110,0,3,0,0],[111,0,3,0,0],[112,0,3,0,0]],[[183,0,0,1,0],[184,0,0,1,0],[185,0,0,0,0],[186,1,0,0,0],[187,1,0,0,0],[188,1,0,0,0],[189,0,0,0,0],[190,0,1,0,1],[191,0,1,1,0],[192,0,1,1,0],[193,1,1,0,0],[194,1,1,0,0],[195,1,1,0,0],[196,0,1,1,0]],[[272,0,0,1,0],[273,1,0,1,0],[274,1,0,0,0],[275,1,0,1,0],[276,1,0,0,0],[277,0,0,0,1],[278,0,0,1,0],[279,0,0,1,0],[280,0,0,1,0],[281,0,0,0,0],[282,0,0,1,0],[283,0,0,0,0],[284,0,0,0,0],[285,0,0,0,0],[286,0,0,0,0],[287,0,1,0,0],[288,0,1,0,0],[289,0,1,0,0],[290,1,1,0,0],[291,1,1,0,0],[292,0,1,0,0],[293,0,1,1,0],[294,0,1,0,0],[295,1,1,0,0],[296,1,1,0,0],[297,0,2,1,0],[298,0,2,1,0],[299,0,2,0,0],[300,0,2,0,0],[301,0,2,0,0],[302,0,2,0,0],[303,0,2,0,0]],[[379,0,0,0,1],[380,1,0,0,1],[381,1,0,0,1],[382,1,0,0,1],[383,1,0,0,1],[384,0,0,1,0],[385,0,0,0,1],[386,0,0,0,1],[387,1,0,0,1],[388,0,0,0,1],[389,0,0,0,1],[390,0,0,0,1],[391,0,0,0,1],[392,0,0,0,1],[393,0,0,0,1],[394,0,1,0,0],[395,1,1,0,0],[396,1,1,0,0],[397,1,1,0,0],[398,0,1,0,0],[399,1,1,0,0],[400,0,1,0,0],[401,0,1,0,0],[402,0,1,0,0],[403,0,1,0,0],[404,0,1,0,0],[405,0,1,0,0],[406,0,1,0,0],[407,0,1,1,0]]]};
function globe(t){
const x=1140,y=450,R=295;
glow(x,y,408,'#167c91',.27);
for(let k=0;k<4;k++)ring(x,y,R+32+k*17,sea,1.2,.18-k*.035);
function proj(p,a,r=R){
let u=sin(p)*cos(a)*r,v=cos(p)*r;return [x+u*.957+v*.29,y+v*.957-u*.29,sin(p)*sin(a)]
}
for(let i=1;i<16;i++)path(arr(121,j=>proj(PI*i/16,TAU*j/120+t*.1)),sky,.85,.24);
for(let i=0;i<24;i++)path(arr(65,j=>proj(PI*j/64,TAU*i/24+t*.1)),sky,.85,.23);
let pts=arr(78,i=>proj(Math.acos(1-2*(i+.5)/78),i*2.39996+t*.1));
pts.map(([X,Y,z],i)=>({X,Y,z,i})).sort((a,b)=>a.z-b.z).forEach(({X,Y,z,i})=>{
let f=ease((t+.22-i*.034)/.82),b=pts[(i+8)%78];
line(X,Y,mix(X,b[0],f),mix(Y,b[1],f),sea,1.2,f*(.21+z*.14));
if(!f)return;
let c=['#ff7850','#168e91','#ffc244','#ff9f8e','#896b9f'][i%5];
A(.78+.22*z,()=>move(X,Y+.9*sin(t*1.7+i),.05*sin(i+t*.77),f*(.84+.25*z),()=>{
g.fillStyle=c;g.beginPath();g.ellipse(0,0,27,22,0,0,TAU);g.fill();
let d=i%2?1:-1;g.beginPath();g.moveTo(6*d,18);g.lineTo(20*d,29);g.lineTo(16*d,12);g.fill();
for(let k=-1;k<=1;k++)dot(9*k,0,2.65,[2,3].includes(i%5)?ink:white)
}))
})
}
function panel(t){
globe(t);
title('78',87,319,210,gold);
title('experts in 13 countries',94,433,63,white,'left',687);
appear(t-1.1,()=>{lines('answered six open-ended|questions about what psychedelic|researchers should measure.',96,564,39,white,1.39)});
}
function words(t){
let x=1110,y=448,R=295*mix(.22,1,ease(t/6.8)),turn=t*.11;
glow(x,y,480,'#295bad',.28);
for(let i=0;i<1233;i++){
let q=dots[i],v=clip((t-q.u*5.65)/2.5),p=sm(0,1,v),a=q.a+turn+.4*sin(q.r*7+t*.49);
let X=x+R*sqrt(q.r)*cos(a),Y=y+R*sqrt(q.r)*sin(a);
let side=i%3,dx=[650,350,-326][side],dy=[(q.s-.5)*750,-580,582][side];
X+=dx*pow(1-p,2)+110*sin(PI*p);Y+=dy*(1-p)+60*sin(p*PI*2);
if(v>0)dot(X,Y,1.25+p*2.4,colors[i%8],.34+q.k*.63)
}
for(let i=0;i<87;i++){
let q=dots[i],u=clip((t+.6-q.r*6)/3.3),b=sm(.03,.98,u),a=i*2.39996+turn*.44,d=260*sqrt((i+.5)/98);
let X=x+d*cos(a),Y=y+d*sin(a),k=i%4;
X+=(1-b)*[695,400,-268,715][k];Y+=(1-b)*[-287,598,-646,345][k];
let main=i%7===0,idx=i/7;
if(main){
let [cx,cy]=[[0,-230],[-122,-156],[100,-160],[-159,-80],[65,-82],[-90,-7],[128,2],[-163,65],[50,72],[-95,143],[133,147],[7,225],[205,-37]][idx];
X=mix(X,x+cx+6*sin(t+idx),b);Y=mix(Y,y+cy+6*cos(t+idx),b)
}
let shrink=sm(7.52+q.s*.61,9.35+q.s*.23,t);dot(X,Y,3.5,colors[i%8],shrink*(1-sm(9.25,9.6,t)));let z=(main?32:16+q.v*7)*(1.35-.35*b);
A((1-shrink)*sm(0,.25,u)*(.96-b*(main?0:.69)),()=>move(X,Y,(1-b)*sin(a)*.75+.11*sin(a+t*.29),1-shrink*.96,()=>{
if(main)glow(0,-7,98,'#09132b',.93*b);drawWord(i,1.35-.35*b)
}))
}
A(1-sm(8.73,9.59,t),()=>{
title('26,000',86,303,152,gold);
txt('words',91,405,98,white,'i','left',-3);
appear(t-.56,()=>{
txt('reflecting your views on what data',96,519,38,white,'r','left',0,682);
let prefix='matters, and matters ';
txt(prefix,96,573,38,white);
let X=96+g.measureText(prefix).width;
txt('most',X,573,42,gold,'i');
txt(', for',X+g.measureText('most').width,573,38,white);
lines('clinical, academic, and|economic purposes.',96,627,38,white,1.42)
})
})
}
function sift(t){
let m=sm(0,1.4,t),out=sm(8.88,9.58,t);
A(1-out,()=>{
appear(t-.61,()=>title('We analyzed your responses',800,203,70,white,'center'));
appear(t-.43,()=>{title('1,233',365,744,90,gold,'center');txt('candidate items',365,797,34,white,'r','center')});
appear(t-3.15,()=>{title('393',1235,744,90,sea,'center');txt('distinct preliminary items',1235,797,34,white,'r','center')});
let f=ease(t/1.7);
A(f,()=>{
for(let k=0;k<3;k++){
let x=689+k*109,w=192-k*41;
glow(x,469,152,sea,.095);
for(let j=0;j<30;j++){
let y=468+(j-14.5)*w/15,s=sin(j*.4+t*2);
line(x-12,y,x+12,y,sky,1.8,.38+.2*s);dot(x,y,1.6,sea,.6)
}
}
label('CODE',685,728,gold,'center',18);label('COMPARE',800,761,sky,'center',18);label('REFINE',909,794,sea,'center',18);
})
});
for(let i=1232;i>=0;i--){
let q=dots[i],j=i%393,a=q.a+(9.6+t)*.11+.4*sin(q.r*7+(9.6+t)*.49);
let v=sm(1.05+dots[j].u*4.23,4.17+dots[j].u*4.23,t);
let X=mix(1110,365,m)+cos(a)*sqrt(q.r)*mix(295,185,m),Y=mix(448,464,m)+sin(a)*sqrt(q.r)*mix(295,185,m);
let b=j*2.39996,d=9.3*sqrt(j);
let Z=mix(X,1235+d*cos(b),v),V=mix(Y,463+d*sin(b),v);
let pinch=sm(0,.9,t)*Math.exp(-pow((Z-810)/238,2));
V=mix(V,468+sin(j*8.4)*81,pinch);
let extra=1-sm(.36,.71,v);
if(i>=393&&extra===0)continue;
dot(Z,V,mix(3.8,6,v),v>.52?pastel[order[j][0]]:m>q.s?gold:colors[i%8],(i>=393?extra:1)*(.69+.3*q.k))
}
}
const chartOrder=[0,4,1,5,2,6,3,7];
const pastel=['#c7e1b7','#eeebaa','#cecaca','#eec3aa','#f1dea7','#e8b0e3','#dbaeea','#aedeea'];
const deep=['#486e36','#796917','#5c5657','#a14b22','#97600e','#923880','#784195','#176682'];
const order=itemData.groups.flatMap((rows,j)=>rows.map((a,i)=>[j,i,a])).sort((a,b)=>(a[2][0]*193%407)-(b[2][0]*193%407));
const centers=[[907,270],[1160,270],[1410,270],[907,512],[1160,512],[1410,512],[1036,745],[1302,745]];
function categories(t){
appear(t-.08,()=>{title('Eight categories',86,192,69);txt('28 subcategories  ·  407 items today',91,252,35,sky)});
order.forEach(([j,n],i)=>{
let v=sm(j*.073,1.68+j*.073,t),b=i*2.39996,d=9.3*sqrt(i%393),[x,y]=centers[chartOrder.indexOf(j)];
let a=n*2.39996+t*.028,r=11.2*sqrt(n+.6);
dot(mix(1235+d*cos(b),x+r*cos(a),v),mix(463+d*sin(b),y+r*sin(a),v)-sin(v*PI)*60,5.7,pastel[j],i>=393?v:.98)
});
chartOrder.forEach((id,i)=>{
let [x,y]=centers[i],n=itemData.groups[id].length,c=pastel[id],s=names[id];
appear(t-.52-.17*i,()=>{
let Y=337+i*66,R=11.2*sqrt(n)+12;
rect(93,Y-37,665,54,c,5);
txt(s.replace('|',' '),111,Y,28,ink,'b','left',0,557);
txt(String(n),738,Y,30,ink,'b','right');
ring(x,y,R,c,2,.68);
},.83,10)
})
}
const guidelines=['CONSORT 2025','CONSORT-NPT','CONSORT-SPI','CONSORT-Equity','ICH E6(R3)','TIDieR','WIDER','CHEERS 2022','CReDECI 2','GB-BCI','ReSPCT','FDA 2023'];
function sheet(x,y,w,h,fill,rot,fn){
move(x,y,rot,1,()=>{
g.shadowColor='#0b14322a';g.shadowBlur=24;g.shadowOffsetY=10;rect(-w/2,-h/2,w,h,fill,8);g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;
fn(-w/2,-h/2,w,h)
})
}
const scopeColors=['#b24821','#6444b3','#216695','#566925'];
function guide(t){
let a=sm(7.25,8.3,t);
for(let i=11;i>=0;i--){
let v=ease((t+.25-(11-i)*.113)/.96),x=1095+(i%2)*300-149,y=223+floor(i/2)*111;
A(v,()=>move(x+280*(1-v),y+(1-v)*82,(1-v)*.28,1,()=>{
sheet(0,0,276,92,'#fffef9',0,(X,Y)=>{
let c=i===3?mute:scopeColors[i===10?1:i===9?3:i===7||i===8?2:0];rect(X,Y,6,92,c,4);txt(guidelines[i],-114,-2,23,ink,'b','left',0,218);
let scope=['All purposes','All purposes','All purposes','No change to Core','All purposes','All purposes','All purposes','Economic','Economic','Group','Clinical trial','All purposes'][i];
let q=sm(2.47+i*.42,2.96+i*.42,t);ring(103,12,17,c,2,.25);
A(q,()=>{txt('['+scope+']',-114,28,19,c,'b','left',0,191);dot(103,12,18,c);if(i===3)line(95,12,111,12,white,3);else path([[94,12],[101,19],[113,5]],white,3.3)})
})
}))
}
A(1-a,()=>{
title('In Round 2',89,346,107,brick);
lines('you voted on how to reconcile the|tentative items with best practices|from 12 research guidelines.',96,455,39,ink,1.32,'left','r',655);
});
appear(t-7.84,()=>{
title('Your votes made',90,226,62,ink);
title('127',90,382,132,scopeColors[0]);lines('items Core across all purposes',96,445,37,ink);
line(97,504,699,504,ink,1.5,.21);
title('66',90,652,132,ink);lines('other items Core for specific contexts',96,716,34,ink); ['Clinical trial','Economic','Group'].forEach((s,i)=>{txt('['+s+']',[96,294,454][i],781,26,scopeColors[i+1],'b')});
})
}
const cards=[[31, "Level of education", 20, 49, 31], [44, "Socioeconomic status", 45, 49, 6], [48, "Indoors or outdoors", 6, 27, 67], [76, "Zip code", 32, 44, 24], [117, "Psychotic disorders", 0, 12, 88], [187, "Feelings of stigma", 20, 64, 16], [284, "Boredom", 36, 50, 14], [311, "Quality of life", 2, 14, 84], [60, "Music use", 2, 22, 76]];
const sampleRatings=[5,2,7,3,9,6,1,4,8];
const band=['#cc4048','#f4c348','#09815c'];
const pace=[.12,1.97,3.53,4.86,5.38,5.74,6.01,6.22,6.39,6.53];
function ratedCount(t){
let count=0;
for(let j=0;j<9;j++)if(t>=pace[j]+.27*(pace[j+1]-pace[j]))count++;
if(t>6.53)count=9+floor(234*sm(0,1,(t-6.53)/1.85));
return count
}
function voting(t){
title('Individual',89,286,95,ink);txt('item rating',89,379,94,brick,'i','left',-3);
appear(t-.29,()=>{
txt('In Round 3,',95,486,46,emerald,'b');
lines('you rated the importance of the|243 remaining items, one by one.',96,548,39,ink,1.36,'left','r',629)
});
const count=ratedCount(t),z=count/243;
let num=max(0,min(8,lastBy(pace,t))),turn=clip((t-pace[num])/(pace[num+1]-pace[num]));
const leave=sm(num<3?.77:.63,1,turn);
const pale=['#fce5e4','#fff1c6','#daf3e7'],dark=['#ad2e38','#825300','#02654b'];
let mosaic=sm(6.24,6.63,t);
A(mosaic,()=>{
for(let i=0;i<243;i++){
let x=832+(i%18)*35.7,y=213+floor(i/18)*37;
let active=i<count;
rect(x,y,27,30,active?emerald:'#cedbd7',4);
if(active){
path([[x+6,y+15],[x+11,y+20],[x+21,y+9]],white,2.9)
}
}
txt(count+' of 243 items rated',1149,798,36,emerald,'b','center')
});
A(1-mosaic,()=>{
for(let k=2;k>=0;k--){
const s=k?0:leave,b=k-(k?leave:0),[id,name]=cards[min(8,num+k)];
let score=sampleRatings[min(8,num+k)];
let q=k?0:sm(.2,.41,turn),pulse=sin(PI*sm(.22,.52,turn));
A(1-sm(.45,1,s),()=>sheet(1138+b*9+s*324,458-b*15-s*126,698,444,['#fffefa','#f7f6ed','#edf5f1'][k],b*.022+s*.25,(x,y)=>{
label('Item '+id,x+46,y+76,emerald,'left',25);
title(name,x+43,y+154,54,ink,'left',603);
line(x+45,y+197,304,y+197,ink,1.5,.2);
txt('How important is this item?',x+46,y+265,33,ink,'b');
for(let i=1;i<=9;i++){
let X=(i-5)*68.8,Y=y+350,idx=floor((i-1)/3),on=i===score&&q>.22;
let radius=27+(i===score?4*q+3*pulse*q:0);
dot(X,Y,radius,on?band[idx]:pale[idx]);
ring(X,Y,radius,on?dark[idx]:band[idx],on?2.9:1.6,on?.95:.62);
if(i===score&&q>0)ring(X,Y,33+9*pulse,band[idx],2.5,q*.76);
txt(String(i),X,Y+10,29,on&&idx!==1?'#ffffff':dark[idx],'b','center');
}
}))
}
});
line(96,735,669,735,ink,3,.15);line(96,735,96+573*z,735,emerald,4);dot(96+573*z,735,7,emerald)
}
function scores(t){
title('Overall scores',90,274,83);
lines('An item became Core if it met|both conditions across the panel.',95,363,37,white,1.4,'left','r',673);
appear(t-.42,()=>{txt('At least 70%',96,542,52,sea,'b');txt('rated it 7 to 9.',96,594,37,white)});
appear(t-1.64,()=>{txt('No more than 15%',96,710,52,'#ff9898','b');txt('rated it 1 to 3.',96,762,37,white)});
let x=1146;
glow(x,461,392,'#137f8a',.25);ring(x,454,293,sky,1.4,.21);
ring(x,454,260,sea,14,.14);ring(x,454,260,sea,14,1,-PI/2,-PI/2+TAU*itemData.music[0]*sm(.61,3.61,t));
ring(x,454,227,'#ff9898',11,.19);ring(x,454,227,'#ff9898',11,1,-PI/2,-PI/2+TAU*itemData.music[1]*sm(2.66,4.66,t));
label('Example  ·  Item 60',x,353,sky,'center',19);title('Music use',x,425,59,white,'center');
[['76%',sea],['2%','#ff9898']].forEach(([s,c],i)=>appear(t-.85-i*1.3,()=>{
let X=x-78+i*156;txt(s,X,512,52,c,'b','center');txt(i?'1 to 3':'7 to 9',X,552,25,white,'r','center')
}));
appear(t-4.9,()=>{rect(x-127,691,254,86,sea,43);path([[x-78,733],[x-65,746],[x-42,720]],ink,5);txt('Core',x+33,749,45,ink,'b','center')})
}
function comments(t){
title('221',85,340,174,gold);title('comments',90,438,80);
txt('on 121 items',94,528,57,sea,'i');
appear(t-1.7,()=>lines('led us to regroup|some items and reword others.',97,635,35,white,1.34));
let x=1141,y=448;glow(x,y,437,'#6646a3',.25);
for(let i=0;i<221;i++){
let a=i*2.4+t*.097,r=22*sqrt(i+.5),q=dots[i],p=sm(2.66+q.u*.52,3.88+q.u*.52,t);
let X=mix(x+r*cos(a),x-210+i%13*35,p),Y=mix(y+r*sin(a),y-235+floor(i/13)*29,p);
A((1-p)*ease((t+.13-q.r*1.56)/1),()=>move(X,Y,.1*sin(a),1,()=>{
let c=colors[i%8];rect(-13,-10,26,18,c,5);g.beginPath();g.moveTo(-7,7);g.lineTo(-7,14);g.lineTo(0,7);g.fillStyle=c;g.fill();
for(let j=-1;j<2;j++)dot(j*6,-1,1.7,ink)
}))
}
const q=sm(3.54,4.55,t),moveItem=sm(5,6.58,t),change=sm(6.63,7.7,t);
A(q,()=>{
let rows=['Description of dosing setting','Sensory modulation','Use of eyeshades','Audio equipment'];
label('Illustrative edit',x-305,187,sky,'left',20);
[0,1,2,3].forEach(i=>{
let focus=i===3,r=focus?3-moveItem:i===2?2+moveItem:i,yy=268+r*128;
let ox=focus?71*sin(PI*moveItem):-55*sin(PI*moveItem)*(i===2?1:0);
move(x+ox,yy,focus?.047*sin(PI*moveItem):0,1,()=>{
rect(-311,-46,622,97,focus?'#fbe3bf':'#20395a',9);
dot(-276,1,8,focus?brick:colors[i]);let indent=i>1?26*moveItem:0;
A(focus?1-change:1,()=>txt(rows[i],-246+indent,11-18*(focus?change:0),30,focus?ink:white,'b','left',0,512));
if(focus){
line(-246+indent,3,-246+indent+246*sm(6.12,6.85,t),3,brick,2.8,(1-change)*sm(6.1,6.4,t));
A(change,()=>lines('Headphones, speakers, or both|used for music',-220,-5+17*(1-change),28,ink,1.2,'left','b',480))
}
})
});
let status=t<5?'Review':t<6.7?'Regroup':t<7.7?'Reword':'Revised';
txt(status,x,799,38,gold,'i','center')
})
}
const structure=[["Sex/gender",2],["Race/ethnicity",2],["Country",2],["Professional role",4],["Forms of expertise",8],["Drugs of expertise",9],["Level of experience",2]].map(([s,n])=>[s,Array(n).fill(0)]);
function subgroups(t){
title('Subgroup analyses of scores',89,187,69);
txt('For items below the overall Core threshold, we checked whether any subgroup met it.',94,251,33,sky,'r','left',0,1416);
structure.forEach(([s,entries],i)=>{
let Y=350+i*73,c=colors[i],tm=.25+i*.46;
let q=sm(tm,tm+.58,t),X=470,dx=37;
A(q,()=>{
txt(s,97,Y+11,34,white,'r','left',0,348);
let end=X+(entries.length-1)*dx;
line(X,Y,end,Y,c,1.7,.38);
g.beginPath();g.moveTo(end,Y);g.bezierCurveTo(847,Y,835,555,966,555);g.strokeStyle=c;g.lineWidth=1.8;A(.53,()=>g.stroke());
entries.forEach((name,j)=>{
let x=X+j*dx,u=ease((t-tm-j*.09)/.59);
dot(x,Y,12*u,ink);ring(x,Y,11*u,c,2.1,.94);dot(x,Y,6.3*u,c);
let f=clip((t-tm-.67-j*.14)/1.97);
if(f>0&&f<1){
let b=1-f;
dot(end*b*b*b+3*847*b*b*f+3*835*b*f*f+966*f*f*f,mix(Y,555,sm(0,1,f)),4.2,c,sin(f*PI))
}
})
})
});
let x=1207;glow(x,555,333,'#297990',.23);
for(let i=0;i<structure.length;i++)ring(x,555,230,colors[i],5,sm(.15+i*.44,.88+i*.44,t),i*TAU/structure.length+.05+t*.08,(i+1)*TAU/structure.length-.05+t*.08);
appear(t-3.77,()=>{
label('Example  ·  Item 126',x,421,sky,'center',18);title('Panic',x,498,67,white,'center');
txt('Below Core overall',x,561,32,gold,'b','center');line(x-138,595,x+138,595,sky,1,.48);
lines('Met the threshold|in a subgroup',x,641,31,sea,1.21,'center','b')
})
}
function reasons(t){
title('77 items return for rating in Round 4',800,212,71,white,'center',1430);
let texts=['Those meeting the Core|threshold in a subgroup|but not overall','Those whose importance|differed significantly by|purpose in Round 1','Those reworked in|response to your|comments'];
for(let j=0;j<3;j++){
let x=313+j*487,c=[sea,iris,gold][j];
if(j>0)line(x-244,324,x-244,727,sky,1,.24);
appear(t-.22-j*.9,()=>{
glow(x,421,170,c,.105);
if(!j){
structure.forEach(([,entries],i)=>{
let a=i*TAU/structure.length+t*.085;
move(x,414,a,1,()=>{
line(0,-22,0,-112,colors[i],1.8,.52);
entries.forEach((_,k)=>{
let X=((k%3)-(min(3,entries.length-3*floor(k/3))-1)*.5)*19,Y=-82-floor(k/3)*19;
dot(X,Y,6.8,colors[i]);ring(X,Y,8.6,colors[i],1,.72)
})
})
});
ring(x,414,30,sea,2.3);dot(x,414,13,sea)
}else if(j===1){
for(let i=0;i<3;i++)move(x,410,i*TAU/3+t*.1,1,()=>{
g.beginPath();g.ellipse(0,-43,56,83,0,0,TAU);g.strokeStyle=colors[i];g.lineWidth=2.6;g.stroke();dot(0,-88,9,colors[i])
})
}else{
move(x,407,-.08,1,()=>{
g.strokeStyle=c;g.lineWidth=4;g.beginPath();rounded(-106,-83,212,142,19);g.stroke();
path([[-47,58],[-47,96],[-2,58]],c,4);
for(let i=0;i<3;i++)rect(-74,-45+30*i,[150,109,136][i]*ease((t-1.77-i*.2)/.82),6,white,3)
})
}
lines(texts[j],x,590,32,white,1.3,'center','r',436);
});
}
appear(t-4.18,()=>txt('You’ll rate 76 items by purpose and vote on whether to keep or drop one more.',800,818,29,sky,'r','center'))
}
function definitions(t){
title('A definition',86,279,86,ink);
txt('for every item',87,371,82,brick,'i','left',-2.4,637);
lines('added, taking into account your|questions and feedback.',94,485,35,ink,1.36,'left','r',609);
appear(t-1.53,()=>lines('We then refined all 407 definitions|to reflect the relevant reporting|guidelines.',94,632,35,ink,1.36,'left','r',619));
sheet(1129,459,786,641,'#fffefa',0,()=>{
label('Item 114',-346,-253,emerald,'left',22);
title('Relevant psychiatric diagnoses',-349,-184,48,ink,'left',690);
appear(t-.46,()=>{
txt('Guidelines',-347,-112,26,mute,'b');
[[-186,163,'CONSORT'],[-7,214,'CONSORT-SPI']].forEach(([X,w,tag])=>{
rect(X,-149,w,51,'#fce8dc',25);
txt(tag,X+w/2,-115,24,brick,'b','center')
});
});
line(-345,-65,345,-65,ink,1.4,.2);
const h=46,sz=32,x=-346;
let f=sm(1.86,3.43,t),p=sm(3.55,4.32,t);
const textWord=(s,X,Y,c=ink)=>txt(s,X,Y,sz,c,'r','left',0,695);
textWord('Names',x,1);
const width=s=>{g.font='400 '+sz+'px "Segoe UI",Arial,sans-serif';g.letterSpacing='0px';return g.measureText(s).width};
const init=x+width('Names '),final=x+width('Names and/or diagnostic codes ');
textWord('of',mix(init,final,f),1);
const from=x+width('Names of ');
textWord('psychiatric illnesses',mix(from,x,f),mix(1,1+h,f)+22*sin(PI*f));
A(1-sm(1.6,2.28,t),()=>textWord('.',from+width('psychiatric illnesses'),1));
let wds=['and/or','diagnostic','codes'],cursor=init;
wds.forEach((s,i)=>{
let k=ease((t-2.77-i*.26)/.72);
A(k,()=>textWord(s,cursor,1-11*(1-k),emerald));cursor+=width(s+' ')
});
let xp=x+width('psychiatric illnesses ');
A(p,()=>textWord('of relevance, and how',xp,1+h+14*(1-p),ink));
appear(t-3.84,()=>textWord('determined.',x,1+2*h,ink),.65,11);
appear(t-4.38,()=>{
textWord('For example, by structured interview,',x,1+3*h+23,emerald);
textWord('clinical assessment, or records.',x,1+4*h+23,emerald)
},.91,15)
});
}
function whatHow(t){
let u=sm(1.55,3.56,t);
title('Moving beyond',89,253,76);
txt('what',590,253,76,gold,'i','left',-2);
title('should we measure to:',90,343,75,white,'left',737);
appear(t-1.42,()=>{
txt('How',91,494,84,sea,'i','left',-3);
title('have studies',305,494,79,white,'left',535);
title('measured it so far?',88,582,79,white,'left',735)
});
appear(t-2.72,()=>lines('To find out, we’ve compiled the instruments|listed in psychedelic trial registrations from|every public registry.',95,700,34,white,1.37,'left','r',755));
let X=1177,Y=456;
glow(X,Y,383,'#865799',.37);
for(let j=0;j<18;j++){
let a=t*.113+j*TAU/18,b=a+.22*sin(t*.52);
move(X,Y,b,1,()=>{
let r=274+16*sin(j*2.19+t*.93);
g.beginPath();g.ellipse(0,-164,73,r-151,0,0,TAU);
g.strokeStyle=colors[j%8];g.lineWidth=2;A(.69,()=>g.stroke());
dot(0,-r-11,5.5,colors[j%8])
})
}
dot(X,Y,184,'#131c38');ring(X,Y,185,gold,2.1,.7);
A(1-u,()=>title('?',X,Y+74,231,gold,'center'));
A(u,()=>{
for(let i=0;i<3;i++)move(X+(2-i)*12-8,Y-(2-i)*10+9,.064*(2-i),1,()=>{
rect(-90,-114,180,228,['#94c4d2','#f5ba87',white][i],8);
if(i===2)for(let k=0;k<4;k++){
let y=-71+k*47,f=ease((t-3.41-.34*k)/.68);rect(-57,y,111,5,ink,2);
for(let n=0;n<6;n++)dot(-52+n*20,y+17,5.3,n===k?emerald:sky,n===k?f:.83)
}
})
})
}
const registries=[['ClinicalTrials.gov',506],['ANZCTR',61],['NL-OMON',32],['EU CTIS',24],['EU Clinical Trials Register',21],['ISRCTN',10],['ReBEC',5],['IRCT',3],['JPRN',2],['TCTR',1],['DRKS',1]];
const total=registries.reduce((acc,r)=>acc+r[1],0);
const instrumentXY=i=>[797+i%10*7.3,337+floor(i/10)*8.1];
const endpointXY=i=>[1390+i%8*9,337+floor(i/8)*7.96];
const routes=[],firstArrival=arr(500,()=>Infinity),lastArrival=arr(407,()=>Infinity);
registries.forEach(([,n],j)=>{
for(let i=0;i<n;i++){
let id=routes.length,q=dots[id],dest=(id*173+19)%500;
let depart=1.08+j*.17+q.s*2.58,arrive=depart+1.48+.48*q.r;
routes.push([depart,arrive,496,338+j*39.5,...instrumentXY(dest),q.v,sea,id%11===0||i===0]);
firstArrival[dest]=min(firstArrival[dest],arrive)
}
});
for(let i=0;i<500;i++){
let q=dots[700+i],dest=(i*157+7)%407,depart=6.05+q.u*3.75+.35*(i%10)/9;
depart=max(depart,firstArrival[i]+.35);
let arrive=depart+1.81+.46*q.v;
routes.push([depart,arrive,...instrumentXY(i),...endpointXY(dest),q.r,pastel[order[dest][0]],i%6===0]);
lastArrival[dest]=min(lastArrival[dest],arrive)
}
function flow(t){
function metric(x,number,s,tm,c,w){
appear(t-tm,()=>{title(number,x,214,80,c,'center');txt(s,x,266,30,white,'r','center',0,w)})
}
metric(289,String(total),'registrations in 11 registries',0,gold,459);
metric(831,'500+','distinct instruments',2.38,sea,355);
metric(1303,'1,700+','tentative instrument-item links',6.35,gold,477);
registries.forEach(([name,n],i)=>{
let y=348+i*39.5;
appear(t-.17-i*.145,()=>{
txt(name,84,y,25,white,'b','left',0,304);txt(n+'',462,y,27,gold,'b','right');
if(i<10)line(84,y+12,462,y+12,sky,1,.22)
},.55,8)
});
for(let [start,end,x,y,X,Y,drift,c,trace] of routes){
if(t<start)continue;
let a=clip((t-start)/(end-start)),b=1-a;
let dx=(X-x)*.45,dy=(drift-.5)*49;
if(trace){
g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+dx,y+dy,X-dx,Y-dy,X,Y);
g.strokeStyle=c;g.lineWidth=1.2;A(.116*sm(.1,.88,a),()=>g.stroke())
}
if(a>=1)continue;
let xx=x*b*b*b+3*(x+dx)*a*b*b+3*(X-dx)*a*a*b+X*a*a*a;
let yy=y*b*b*b+3*(y+dy)*a*b*b+3*(Y-dy)*a*a*b+Y*a*a*a;
dot(xx,yy,x===496?2.4:2.75,c,sm(0,.1,a)*.89)
}
firstArrival.forEach((at,i)=>{
if(t<at)return;
let [x,y]=instrumentXY(i),r=2.6+2.6*(1-sm(0,.42,t-at));
rect(x-r,y-r,2*r,2*r,sea,1.4)
});
lastArrival.forEach((at,i)=>{
if(t<at)return;
let [x,y]=endpointXY(i);
dot(x,y,3.04+2.8*(1-sm(0,.5,t-at)),pastel[order[i][0]])
});
appear(t-8.32,()=>txt('We linked instruments from psychedelic trials to the items you proposed.',795,823,33,white,'r','center'));
txt('Illustrative links',1510,866,18,sky,'i','right')
}
function upcoming(t){
title('In the final round',87,257,86,ink,'left',687);
lines('You’ll rate the importance of the|remaining items by specific purpose,|and overall if they were modified,|and wrap up a few loose ends.',95,368,39,ink,1.36,'left','r',654);
appear(t-.52,()=>{title('77',88,751,145,brick);txt('items for your vote',293,743,42,brick,'i','left',-1)});
let sets=[[43,'Rate by purpose'],[33,'Rate overall and by purpose'],[1,'Keep as Supplementary or drop']];
sets.forEach(([val,s],j)=>{
let x=818,y=231+j*224,c=[emerald,'#5f4a94',brick][j];
appear(t-.54-j*1.4,()=>{
title((j<2?'~':'')+val,x,y+41,78,c,'left',149);txt(s,x+164,y+23,32,ink,'b','left',0,537);
for(let i=0;i<val;i++){
let u=ease((t-.75-j*1.4-i*.028)/.71),X=x+10+i%22*30,Y=y+91+floor(i/22)*29;
dot(X,Y,8*u,c);ring(X,Y,12*u,c,1.2,.56)
}
if(j<2)line(x,y+167,1500,y+167,ink,1.3,.2)
})
})
}
function stack(t,x0=864){
let width=631;
chartOrder.forEach((id,i)=>{
const rows=itemData.groups[id];
let y=84+i*100,c=deep[id],x=x0,sz=15.1;
let a=sm(.03+i*.19,.88+i*.19,t);
A(a,()=>{
rect(x-8,y-27,width+16,37,pastel[id],4);
txt(names[id].replace('|',' '),x+5,y,24,ink,'b','left',0,width-62);txt(String(rows.length),x+width-4,y,24,ink,'b','right');
rows.forEach(([id,lev,sub,flag,core],j)=>{
let X=x+7+(j%42)*sz,Y=y+27+floor(j/42)*17;
let v=ease((t-i*.19-j*.013)/.82);
Y+=(1-v)*16;
dot(X,Y,4.2*v,c,core?1:.71);
if(flag)ring(X,Y,6.6*v,brick,1.9,.95);
});
if(i<7)line(x,y+65,x+width,y+65,ink,1,.14)
})
})
}
function hierarchy(t){
stack(t,86);
title('Where StaMPS stands',836,114,68,ink,'left',695);
appear(t-6.7,()=>{
dot(885,854,5.5,emerald);ring(885,854,9.5,brick,2.2);
txt('Items returning in Round 4',909,863,25,mute)
});
const fields=[
['Round 1 suggestions','How many experts suggested the item for|each purpose',emerald],
['Reporting guidelines','Which guidelines apply to the item',brick],
['Importance ratings','Importance overall and per subgroups','#584288'],
['Definition','What the item means',emerald],
['Instrument examples','How studies have measured it',brick]
];
const stem=791;
chartOrder.forEach((id,i)=>{
let yy=93+100*i,f=sm(.28+i*.18,1.42+i*.18,t);
A(f,()=>{
g.beginPath();g.moveTo(735,yy);g.bezierCurveTo(774,yy,750,464,stem,464);g.lineWidth=1.7;g.strokeStyle=deep[id];g.stroke();
dot(735,yy,4.1,deep[id])
})
});
A(sm(1,2.21,t),()=>{line(stem,229,stem,760,emerald,1.9,.55);dot(stem,464,6,emerald)});
fields.forEach(([h,s,c],j)=>{
let y=[229,379,506,633,760][j],time=t-.85-j*1.29,k=ease(time/.96);
A(k,()=>{
let x=881;
line(stem,y,x-41,y,c,1.8,.55);dot(stem,y,4,c);
move(x,y,0,.77+.23*k,()=>{
dot(0,0,46,'#fffef9');ring(0,0,46,c,1.6,.54);
const pop=i=>ease((time-.12-i*.083)/.54);
if(j===0){
for(let i=0;i<3;i++){let a=-21+21*i;dot(a,-13,7*pop(i),c);ring(a,11,9.5*pop(i),c,3,1,PI,TAU);line(a-9.5,11,a-9.5,16,c,3,pop(i));line(a+9.5,11,a+9.5,16,c,3,pop(i))}
}else if(j===1){
for(let i=0;i<3;i++){let a=i*16-17;path([[-23,a],[-19,a+4],[-12,a-5]],c,3,pop(i));line(-4,a,22,a,c,3,pop(i))}
}else if(j===2){
for(let i=0;i<3;i++){let a=i*16-17;line(-24,a,24,a,c,2,.52);dot([-11,14,5][i],a,5.5*pop(i),c)}
}else if(j===3){
txt('Aa',-1,5,35,c,'s','center');line(-20,16,20,16,c,2.4,pop(0))
}else{
for(let r=-1;r<=1;r++)for(let i=0;i<4;i++){
let a=-22+i*15,b=r*16;ring(a,b,4,c,1.6,pop(i));if(i===[1,3,0][r+1])dot(a,b,4*pop(i),c)
}
}
});
title(h,955,y-6,40,c,'left',551);
lines(s,957,y+35,28,ink,1.25,'left','r',559)
})
});
}
function end(t){
rosette(8+t*.72,1269,372,264,true);
t*=1.15;
title('StaMPS',85,107,61,emerald);
line(324,61,324,110,emerald,1.6,.5);
txt('Standardizing Measures in Psychedelic Science',348,97,28,ink,'b','left',0,644);
line(90,151,948,151,ink,1.4,.25);
const reveal=(at,draw)=>{
const fade=sm(at,at+.98,t);
A(fade,()=>{g.translate(0,8*(1-fade));draw()})
};
const body=(s,y)=>lines(s,91,y,32,ink,1.35,'left','r',889);
body('This study has been quite a journey. Although it’s not quite|finished, we are delighted with the framework and tool that|are emerging and hope you will be proud of what you’ve|helped build.',215);
reveal(10.8,()=>body('In the new year, we’ll share with you the updated tool and|request your kind participation once more for Round 4.',413));
reveal(18,()=>body('But for now, as 2026 draws to a close, we simply wish to|express our sincere gratitude for the hours and expertise|you have contributed thus far.',526));
reveal(27,()=>txt('Thank you.',90,694,48,emerald,'s'));
reveal(27.85,()=>txt('Sara, Elisabeth, Alex, Dara & Kyle',91,753,36,emerald,'i'));
marks.forEach((im,i)=>{if(im.naturalWidth)g.drawImage(im,93+227*i,794,i?225:211,63)});
appear(t-1.84,()=>{
title('Round 4',1268,720,66,ink,'center');
txt('Opens January 4, 2027',1268,787,43,brick,'i','center',-.95,515)
})
}
const parts=[intro,panel,words,sift,categories,guide,voting,scores,comments,subgroups,reasons,definitions,whatHow,flow,hierarchy,upcoming,end];
function render(t){
g.setTransform(canvas.width/1600,0,0,canvas.height/900,0,0);
g.lineCap='round';g.lineJoin='round';g.globalAlpha=1;
let j=chapterAt(t),dt=t-chapters[j][0];
let L=sm(45.2,46,t)-sm(69.2,70,t)+sm(110,110.8,t)-sm(122,122.8,t)+sm(148.4,149.2,t);
if(L<1)g.drawImage(back(0),0,0,1600,900);
if(L>0)A(L,()=>g.drawImage(back(1),0,0,1600,900));
let e=j<16?chapters[j+1][0]-t:10;
let a=([0,3,4].includes(j)?1:sm(-.11,.44,dt))*([2,3].includes(j)?1:sm(-.11,.44,e));
A(a,()=>parts[j](dt));
if(j>0&&j<14||j===15){
let ch=j<=4?'ROUND 1':j===5?'ROUND 2':j<11?'ROUND 3':j===11?'NEW: ITEM DEFINITIONS':j<14?'NEW: LINKS TO EXISTING INSTRUMENTS':'ROUND 4';
A(sm(7.1,7.6,t)*(j===13?1-sm(148.4,148.8,t):j===15?a:1),()=>header(ch,t,L>.52))
}
}
const $=s=>document.getElementById(s),play=$('play'),seek=$('seek'),music=$('music'),jump=$('jump'),stage=$('stage');
const endTime=+seek.max, stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
let pos=0,running=false,start=0,frame=0,timer=0,muted=false,chapter=-1,stampShown='',pushTime=null,token=0,notice=0;
function state(el,label){el.setAttribute('aria-label',label);el.title=label}
function say(s,ms=0){clearTimeout(notice);$('status').textContent=s;if(ms)notice=setTimeout(()=>say(''),ms)}
function wake(){
stage.classList.remove('hide');clearTimeout(timer);
if(running&&stage.classList.contains('expanded'))timer=setTimeout(()=>{if(running&&!stage.querySelector('nav :focus-visible'))stage.classList.add('hide')},2600)
}
chapters.forEach(([s,n],i)=>jump.add(new Option(n,i)));
function jumpTo(i){go(chapters[i][0]+(i ? .52 : 0))}
const settled={5:9,6:8.6,7:5.8,11:5.5,13:13.2,14:8,15:5.6};
let lastHold=-1;
let shown=-1;
function paint(){
const ix=chapterAt(pos);
const hold=pos-cueTimes[ix]>=settled[ix]&&cueTimes[ix+1]-pos>.5?ix:-1;
if(hold<0||lastHold!==hold)render(pos);
lastHold=hold;
const step=round(pos*10);if(step!==shown){shown=step;seek.value=pos;seek.style.setProperty('--bar',(100*pos/endTime)+'%')}
const when=stamp(pos);
if(when!==stampShown){stampShown=when;$('now').textContent=when;seek.setAttribute('aria-valuetext',when+' of 3:26')}
if(ix!==chapter){chapter=ix;jump.value=ix;$('current').textContent=chapters[ix][1]}
}
function syncButtons(){
state(play,running?'Pause':pos>=endTime?'Replay':'Play');
$('glyph').setAttribute('d',running?'M6 4h4v16H6ZM14 4h4v16h-4Z':'M6 3 21 12 6 21Z');
state($('sound'),muted?'Turn sound on':'Mute');
$('waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14');
wake()
}
let anchorTime=0,anchorPos=0,clockReady=false;
function tick(now){
if(!running)return;
let t=pos;
if(muted)t=max(pos,(now-start)/1000);
else if(music.ended)t=endTime;
else if(pushTime===null&&!music.seeking&&music.readyState>=2&&!music.paused){
const heard=music.currentTime;
if(!clockReady||now-anchorTime>250){
anchorTime=now;anchorPos=heard;clockReady=true;
}
const projected=anchorPos+(now-anchorTime)/1000;
const delta=heard-projected;
if(Math.abs(delta)>.12){anchorTime=now;anchorPos=heard;t=heard}
else{
const adjust=delta*min(.12,(now-anchorTime)/1200);
t=max(t,projected+adjust);anchorTime=now;anchorPos=t
}
}else clockReady=false;
if(t>=endTime){pos=endTime;paint();pause();return}
if(t!==pos){pos=t;paint()}
frame=requestAnimationFrame(tick)
}
function applyTime(){
if(pushTime===null||!music.readyState)return;
const goal=pushTime;pushTime=null;
if(Math.abs(music.currentTime-goal)>.035)music.currentTime=goal
}
function fail(id){
if(id!==token||muted||!running)return;
muted=true;music.pause();start=performance.now()-pos*1000;
syncButtons();say('Playing without audio. Tap the speaker to retry.',5000)
}
function align(){
clockReady=false;
start=performance.now()-pos*1000;let id=++token;
pushTime=pos;say('');
if(!running||muted){music.pause();return}
if(!music.hasAttribute('src'))music.src=music.dataset.src;
else if(music.error)music.load();
applyTime();
if(music.paused){
const promise=music.play();
if(promise)promise.catch(()=>fail(id))
}
}
music.onloadedmetadata=applyTime;
music.onwaiting=()=>{if(running&&!muted)say('Buffering…')};
music.onplaying=()=>{if(!muted)say('')};
music.onerror=()=>fail(token);
function go(t){
pos=max(0,min(endTime,t));align();paint();syncButtons()
}
function pause(){running=false;cancelAnimationFrame(frame);align();syncButtons()}
function begin(){
if(pos>=endTime)pos=0;
running=true;cancelAnimationFrame(frame);align();syncButtons();paint();frame=requestAnimationFrame(tick)
}
function toggle(){if(running)pause();else begin()}
stage.onpointermove=stage.onfocusin=stage.onpointerdown=wake;
play.onclick=canvas.onclick=toggle;
$('restart').onclick=()=>{pos=0;begin()};
seek.oninput=()=>go(+seek.value);
jump.onchange=()=>jumpTo(+jump.value);
$('sound').onclick=()=>{muted=!muted;align();syncButtons()};
function expand(on){
document.body.classList.toggle('expanded',on);stage.classList.toggle('expanded',on);
state($('full'),on?'Exit full screen':'Full screen');
$('corners').setAttribute('d',on?'M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4':'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5');wake()
}
$('full').onclick=async()=>{
if(document.fullscreenElement){await document.exitFullscreen();return}
if(stage.classList.contains('expanded')){expand(false);return}
if(stage.requestFullscreen&&document.fullscreenEnabled){
try{await stage.requestFullscreen();return}catch(e){}
}
expand(true)
};
document.addEventListener('fullscreenchange',()=>expand(document.fullscreenElement===stage));
document.addEventListener('keydown',e=>{
if(e.key==='Escape'&&!document.fullscreenElement&&stage.classList.contains('expanded')){expand(false);return}
if(e.altKey||e.ctrlKey||e.metaKey||['INPUT','SELECT','SUMMARY'].includes(e.target.tagName))return;
if(e.key===' '&&e.target.tagName!=='BUTTON'){toggle();e.preventDefault()}
if(e.key==='ArrowLeft'||e.key==='ArrowRight'){go(pos+(e.key==='ArrowRight'?5:-5));e.preventDefault()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()});
paint();
Promise.all(marks.map(i=>i.decode())).then(()=>{if(chapter===16)paint()}).catch(()=>{});
const idle=fn=>('requestIdleCallback' in window?requestIdleCallback(fn,{timeout:2500}):setTimeout(fn,70));
let warmed=0;
function warm(){for(let i=0;i<6&&warmed<87;i++)cloudWord(warmed++);if(warmed<87)idle(warm)}
idle(warm);
idle(()=>{back(1,true);function more(){if(fillPaper){fillPaper();idle(more)}}more()});
let lastSample=-1,fastFrames=0,attempts=0;
function detect(ts){
if(lastSample>=0&&ts>lastSample&&ts-lastSample<13)fastFrames++;
lastSample=ts;
if(fastFrames>=3)idle(()=>{try{gpu=createGPU()}catch(e){gpu=null}});
else if(++attempts<36)requestAnimationFrame(detect)
}
requestAnimationFrame(detect);
})();