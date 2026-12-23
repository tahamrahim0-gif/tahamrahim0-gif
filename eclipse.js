(()=>{
'use strict';
const c=el('eclipse'),g=c.getContext('2d'),motion=el('motion');
const {PI,sin,cos,min,max,random}=Math, tau=PI*2;
let w,h,dpr,r,t=0,roll=-12,tilt=.155,drag,frame,previous,visible=false,warp=0;
const paused=()=>motion.title.startsWith('Play');
let zoom=1,target=1;
function changeZoom(value){
 target=min(2.5,max(.6,Math.round(value*10)/10));
 el('scale').textContent=target.toFixed(1)+'×';
 el('in').disabled=target>=2.5;el('out').disabled=target<=.6;
 if(paused()){zoom=target;paint()}
}
el('out').onclick=()=>changeZoom(target-.2);
el('in').onclick=()=>changeZoom(target+.2);
el('scale').onclick=()=>changeZoom(1);
const stars=Array.from({length:810},()=>[random()-.5,random()-.5,random()**4,random()*tau]);
const streams=Array.from({length:1350},(_,i)=>{
 const radius=1.16+random()**1.35*2.86;
 return {radius,phase:random()*tau,speed:1.85/radius**1.5,
  span:i%6?.005+random()**3*.35:.6+random()*.9,
  thickness:.002+random()**5*.019,offset:(random()-.5)*.07,
  color:['#ffe2a1','#ffb34c','#fff5dc','#e18b35'][i%4],
  light:(.15+random()*.84)*(1-radius/4.18)}
});
function haze(x,y,width,height,colors){
 g.save();g.translate(x,y);g.scale(width,height);
 const ink=g.createRadialGradient(0,0,0,0,0,1);
 for(const [p,color] of colors)ink.addColorStop(p,color);
 g.fillStyle=ink;g.fillRect(-1,-1,2,2);g.restore()
}
function ring(radius,width,color,start=0,end=tau){
 g.beginPath();g.arc(0,0,radius,start,end);g.lineWidth=width;g.strokeStyle=color;g.stroke()
}
// Project circular orbits onto the camera plane, split around the shadow.
function disk(front){
 const pitch=sin(tilt),depth=cos(tilt)/15;
 g.save();g.globalCompositeOperation='lighter';
 for(const s of streams){
  let angle=(s.phase+t*s.speed)%tau;
  const start=front?0:PI,end=start+PI;
  if(angle>end)angle-=tau;
  const a=max(start,angle),b=min(end,angle+s.span);
  if(b<=a)continue;
  const step=(b-a)/Math.ceil((b-a)*17);
  g.beginPath();
  for(let u=a;u<b+step*.5;u+=step){
   const z=s.radius*sin(u),k=1/(1-depth*z);
   g.lineTo(s.radius*cos(u)*k,(pitch*z+s.offset)*k)
  }
  g.strokeStyle=s.color;g.globalAlpha=s.light*(front?.58:.82);
  g.lineWidth=s.thickness;g.stroke()
 }
 g.restore()
}
function paint(){
 if(!w||c.hidden)return;
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 const travel=paused()?0:min(1,max(0,scrollY/(h+el('top').offsetHeight)));
 const push=travel*travel;
 g.translate(w/2,h*(.49+.32*travel));
 haze(0,0,w*.54,h*.7,[[0,'#412a19'],[.54,'#21191a'],[1,'#06080d00']]);
 for(const [x,y,size,phase] of stars){
  const k=1+(warp+push*1.7)*size;
  g.globalAlpha=.46+.29*sin(t*1.1+phase)+size*.23;
  g.fillStyle=phase<2?'#90cbff':'#fff1da';
  const px=x*w*k,py=y*h*k,d=.65+size*1.5;
  if(push>.02&&size>.52){
   const trail=.18*push*size;
   g.beginPath();g.moveTo(px*(1-trail),py*(1-trail));g.lineTo(px,py);
   g.lineWidth=.75;g.strokeStyle=g.fillStyle;g.stroke()
  }
  g.fillRect(px,py,d,d);
  if(size>.965){g.fillRect(px-3,py+.65,8,.65);g.fillRect(px+.65,py-3,.65,8)}
 }
 g.globalAlpha=1;
 const scale=r*zoom*(1+push*2.3)*(1+warp**3*5)*(1+.009*sin(t*1.4));
 g.scale(scale,scale);g.rotate(roll*PI/180+push*.43);
 haze(0,0,4.6,.6+tilt*2,[[0,'#ffb04a'],[.5,'#bf6c285e'],[1,'#e1872c00']]);
 disk(false);
 haze(0,0,2,2,[[0,'#ffbe62'],[.49,'#fff1bc'],[.53,'#ffa538e0'],[.63,'#e7924155'],[1,'#f5942300']]);
 for(let i=0;i<29;i++){
  ring(1.03+i*.009,.003+i%5*.0015,'#ffcd7438',PI+.13*sin(i),tau+.05*cos(i))
 }
 ring(1.18,.004,'#ffca7a88');ring(1.018,.024,'#ffe8a2');
 g.fillStyle='#010206';g.beginPath();g.arc(0,0,1,0,tau);g.fill();
 ring(.958,.007,'#ffe7b0');ring(.981,.014,'#ffac4977');
 for(let i=0;i<6;i++)ring(1.05+i*.019,.008,'#fff1c4a8',t*.6+i*1.03,t*.6+i*1.03+.35);
 // Light from the far rim bends around the upper edge.
 for(let j=0;j<7;j++){
  const a=1+j*.024;
  g.beginPath();g.moveTo(-1.9,0);
  g.bezierCurveTo(-.67,0,-1.42,-a,0,-a);
  g.bezierCurveTo(1.42,-a,.67,0,1.9,0);
  g.lineWidth=j?.006:.016;g.strokeStyle=j?'#ffd28466':'#fff4cd';g.stroke()
 }
 haze(0,tilt*1.8,3.35,.25+tilt*.72,[[0,'#ffb75458'],[.65,'#ffbf6338'],[1,'#ff983700']]);
 disk(true);
 for(const side of [-1,1])haze(side*1.05,.14,.53,.14,[[0,'#fffce7'],[.2,'#ffcf75ad'],[1,'#ffa33800']]);
}
function tick(now){
 if(now-previous>=32){
  zoom=Math.abs(target-zoom)<.001?target:zoom+(target-zoom)*.22;
  t+=min(.07,(now-previous)/1000)*(1+warp*8);previous=now;paint()
 }
 frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame);
 if(paused()){zoom=target;paint()}
 if(visible&&!document.hidden&&!c.hidden&&!paused()){
  previous=performance.now();frame=requestAnimationFrame(tick)
 }
}
new ResizeObserver(()=>{
 if(!c.clientWidth)return;
 w=c.clientWidth;h=c.clientHeight;r=min(w/(w<580?6.3:8.35),h*.315);
 dpr=min(devicePixelRatio,2);c.width=w*dpr;c.height=h*dpr;paint()
}).observe(c);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(c);
new MutationObserver(sync).observe(motion,{attributes:true,attributeFilter:['title']});
document.addEventListener('visibilitychange',sync);
function rotate(a,b){
 roll=max(-28,min(28,a));tilt=max(.065,min(.36,b));
 el('angle').textContent=Math.round(roll)+'°';paint()
}
c.onpointerdown=e=>{
 if(e.button!==0)return;
 c.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,roll,tilt}
};
c.onpointermove=e=>{
 if(drag)rotate(drag.roll+64*(e.clientX-drag.x)/w,drag.tilt+(e.clientY-drag.y)/h*.55)
};
c.onlostpointercapture=()=>drag=null;
c.onkeydown=e=>{
 if(['+','=','-','0'].includes(e.key)){if(!e.ctrlKey&&!e.metaKey)changeZoom(e.key==='0'?1:target+(e.key==='-'?-.2:.2));return}
 if(e.key==='Enter')el('warp').click();
 if(!e.key.startsWith('Arrow'))return;
 e.preventDefault();rotate(roll+({ArrowLeft:-3,ArrowRight:3}[e.key]||0),tilt+({ArrowUp:-.03,ArrowDown:.03}[e.key]||0))
};
let timer;
function switchView(planets){
 clearTimeout(timer);warp=0;
 el('flight').hidden=!planets;c.hidden=planets;
 el('map').setAttribute('aria-pressed',planets);
 el('hole').setAttribute('aria-pressed',!planets);
 if(!planets)rotate(-12,.155);
 tone(290);sync()
}
el('hole').onclick=()=>switchView(false);
el('map').onclick=()=>switchView(true);
el('warp').onclick=()=>{
 clearTimeout(timer);tone(160);
 const start=performance.now();
 function fly(){
  warp=paused()?1:min(1,(performance.now()-start)/610);
  if(warp<1){timer=setTimeout(fly,16);return}
  warp=0;paint();el('surprise').click()
 }
 fly()
};
for(const [category,label] of Object.entries({Games:'Games',Web:'Web apps',Automation:'Workflows',Design:'Design'})){
 const n=projects.filter(p=>p[0]===category).length;
 button('sectors',String(n).padStart(2,'0')+'  '+label+' ↗',()=>{
  choose(category);el('projects').scrollIntoView();tone(370)
 })
}
for(const tool of ['C++','SFML','raylib','Python','Django','JavaScript','Node.js','FastAPI','PostgreSQL','Figma','n8n']){
 button('languages',tool,()=>{
  el('search').value=tool;select('All');el('projects').scrollIntoView()
 })
}
})();
