(() => {
'use strict';
const canvas=el('sky'),ctx=canvas.getContext('2d'),host=el('worlds');
const tau=Math.PI*2, {sin,cos,abs,max,min,floor,sqrt,pow}=Math;
const names=['Games','Web','Automation','Design'];
const colors=['#ffb073','#56e7f9','#bd8aff','#ff759e'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,active=0,time=0,phase=0,visible=true,frame,prev=0;
let width,height,ox,oy,w,h,dpr,layout,positions,transition=null,drag=null,ignore=false;
const off=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let seed=417;
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
const lut=Float32Array.from({length:65536},rnd);
const mix=(a,b,t)=>a+(b-a)*t;
function noise(x,y,period=256){
 const ix=floor(x),a=ix&(period-1),b=(ix+1)&(period-1),c=(floor(y)&255)*256,d=(c+256)&65535;
 let u=x-ix,v=y-floor(y);u*=u*(3-2*u);v*=v*(3-2*v);
 return mix(mix(lut[a+c],lut[b+c],u),mix(lut[a+d],lut[b+d],u),v)
}
function clouds(x,y,n=5){
 let a=.56,v=0;
 for(let i=0;i<n;i++){v+=noise(x,y)*a;x=x*2.11+13;y=y*2.07-14;a*=.51}
 return v
}
// Cylindrical maps tile around each sphere, including their turbulent cloud layers.
const palettes=[
 [[47,19,61],[127,43,71],[221,86,55],[255,157,83],[255,218,164],[255,247,218]],
 [[6,22,68],[13,77,136],[17,159,195],[61,221,208],[173,246,239],[238,253,255]],
 [[27,10,74],[61,31,127],[115,74,210],[168,132,250],[244,166,239],[255,226,255]],
 [[65,9,51],[154,20,75],[211,49,97],[247,101,138],[255,182,150],[255,228,185]]
];
function surface(id){
 const map=new Uint8ClampedArray(1024*512*3),palette=palettes[id];
 let k=0;
 for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
  let u=x/1024,v=y/512,warp=noise(u*8,v*6,8)-.5,b=0,p=.52;
  for(let j=4;j<=128;j*=2){
   b+=p*noise(u*j+warp*1.6,v*j*(id===0?2.7:.65)+warp*1.4,j);p*=.52;
  }
  let z=v+(b-.5)*.075+warp*.028;
  let f=id===0?.47+.21*sin(34*z+sin(z*42))+.1*sin(115*z)+.065*sin(320*z)+.48*(b-.5)+.07*noise(u*16,z*400,16):
    id===1?b*1.45-.3+.14*sin(z*22):
    id===2?.5+.28*cos(b*24+v*17)+.5*(b-.5):
    .4+.29*sin(b*11+u*tau*2)+.33*b;
  f=max(0,min(4.999,(f+(rnd()-.5)*.06)*5));
  const l=floor(f);
  for(let c=0;c<3;c++)map[k++]=mix(palette[l][c],palette[l+1][c],f-l)
 }
 return map
}
const textures=[],meshes=new Map();
// Orthographic ray/sphere intersections, with cached normals, UVs, light and rim.
function sphere(n){
 if(meshes.has(n))return meshes.get(n);
 const target=off(n,n),g=target.getContext('2d'),im=g.createImageData(n,n);
 const uv=new Int32Array(n*n),light=new Float32Array(n*n),rim=new Float32Array(n*n);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let x=(i+.5)*2/n-1,y=(j+.5)*2/n-1,z2=1-x*x-y*y;
  if(z2<=0)continue;
  const k=j*n+i,z=sqrt(z2),dot=-.54*x-.73*y+.41*z;
  uv[k]=floor((.5+Math.asin(y)/Math.PI)*511)*1024+floor(512+Math.atan2(x,z)*1024/tau);
  light[k]=.078+1.11*pow(max(0,dot+.025),.63);
  rim[k]=pow(1-z,3.4)*(.43+max(0,dot)*1.12);
  im.data[k*4+3]=min(255,z2*n*90)
 }
 function paint(id,turn){
  const data=im.data,map=textures[id]??=surface(id),offset=floor(turn*1024);
  for(let k=0;k<uv.length;k++){
   const a=light[k];if(!a)continue;
   const m=uv[k],s=3*((m&~1023)+((m+offset)&1023)),l=rim[k],i=4*k;
   data[i]=map[s]*a+5+l*228;
   data[i+1]=map[s+1]*a+4+l*211;
   data[i+2]=map[s+2]*a+17+l*255
  }
  g.putImageData(im,0,0);return target
 }
 meshes.set(n,paint);return paint
}
let backdrop,stars=[];
function background(){
 const bg=off(floor(width*dpr),floor(height*dpr)),g=bg.getContext('2d');
 g.scale(dpr,dpr);
 const neb=off(420,240),ng=neb.getContext('2d'),im=ng.createImageData(420,240);
 for(let i=0;i<420*240;i++){
  const x=i%420/420,y=floor(i/420)/240;
  let f=clouds(x*7,y*5),v=clouds(x*11+f*2,y*10+f*2,6);
  let p=Math.exp(-pow((y-.94+x*.75+(f-.5)*.57)*4,2))*min(1,x*1.6);
  let q=p*pow(v,3)*1.5;
  im.data.set([7+q*117,9+q*67,20+q*207,255],i*4)
 }
 ng.putImageData(im,0,0);g.drawImage(neb,0,0,width,height);
 stars=[];
 for(let i=0;i<width*height/330;i++){
  let x=rnd()*width,y=rnd()*height,r=.2+pow(rnd(),6)*1.05;
  g.globalAlpha=(.17+.79*rnd())*(x<width*.38?.53:1);
  g.fillStyle=i%5?'#edeaff':'#ffd9ae';g.beginPath();g.arc(x,y,r,0,tau);g.fill();
  if(i%67===0)stars.push([x,y,r*4+1])
 }
 backdrop=bg
}
const buttons=names.map((name,id)=>{
 const b=document.createElement('button');host.append(b);b.className='planet';
 b.innerHTML='<span></span>';b.onclick=e=>{
  if(e.detail&&ignore)return;
  if(id===active)visit(id);else focusPlanet(id)
 };
 return b
});
function updateLabels(){
 buttons.forEach((b,i)=>{
  b.classList.toggle('active',i===active);
  b.firstChild.textContent=names[i]+(i===active?' ↓':'');
  b.setAttribute('aria-label',(i===active?'Open ':'Focus ')+names[i]+' projects')
 });
 const n=projects.filter(p=>p[0]===names[active]).length;
 el('readout').textContent='0'+(active+1)+' / 04  ·  '+n+' PROJECT'+(n===1?'':'S')
}
function visit(id){
 choose(names[id]);location.hash='projects';el('projects').scrollIntoView();tone(620)
}
function resize(){
 if(!host.clientWidth)return;
 const bounds=canvas.getBoundingClientRect(),area=host.getBoundingClientRect();
 width=bounds.width;height=bounds.height;ox=area.left-bounds.left;oy=area.top-bounds.top;
 w=area.width;h=area.height;dpr=min(devicePixelRatio||1,1.55);
 canvas.width=width*dpr;canvas.height=height*dpr;
 let r=min(.237*w,.32*h);
 layout=[[.51*w,.49*h,r],[.155*w,.185*h,.20*r],[.865*w,.74*h,.255*r],[.117*w,.78*h,.155*r]];
 positions=destinations();transition=null;
 background();render()
}
function destinations(){return names.map((_,i)=>layout[(i-active+4)%4].slice())}
function focusPlanet(i){
 active=(i+4)%4;updateLabels();tone(330+active*75);
 const end=destinations();
 if(paused){positions=end;render();return}
 transition={from:positions.map(p=>p.slice()),end,start:time}
}
el('next').onclick=()=>focusPlanet(active+1);
el('prev').onclick=()=>focusPlanet(active-1);
host.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();focusPlanet(active+(e.key==='ArrowLeft'?-1:1));buttons[active].focus({preventScroll:true})
 }
});
host.onpointerdown=e=>{if(e.button!==0)return;drag={x:e.clientX,phase};ignore=false};
window.addEventListener('pointermove',e=>{
 if(!drag)return;
 let dx=e.clientX-drag.x;
 if(abs(dx)>4)ignore=true;
 if(ignore){phase=drag.phase-dx/(w*.82);if(paused)render()}
});
window.addEventListener('pointerup',()=>{drag=null;setTimeout(()=>ignore=false,200)});
window.addEventListener('pointercancel',()=>{drag=null;ignore=false});
function glow(x,y,r,c){
 const grad=ctx.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,c);grad.addColorStop(1,c.slice(0,7)+'00');
 ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function rings(r,front,id){
 const end=front?Math.PI:tau;
 ctx.save();ctx.scale(1,.224);
 for(let i=0;i<125;i++){
  let d=1.18+i*.006;
  if((i>76&&i<82)||(i>106&&i<110))continue;
  ctx.beginPath();ctx.arc(0,0,r*d,end-Math.PI,end);
  ctx.lineWidth=.007*r;ctx.globalAlpha=(i<20?.12:i>94?.35:.77)*(.43+.56*lut[i]);
  ctx.strokeStyle=id===0?(i%3?'#ffdaa8':'#ff9e76'):colors[id];ctx.stroke()
 }
 ctx.restore()
}
function planet(i,x,y,r){
 let large=r>layout[0][2]*.5;
 ctx.save();ctx.translate(x,y);ctx.rotate(-.39+sin(time*.26)*.042);
 glow(0,0,r*1.62,colors[i]+'55');
 if(large)rings(r,false,i);
 const n=large?(w<490?256:416):96;
 ctx.drawImage(sphere(n)(i,time*.017+phase+i*.17),-r,-r,r*2,r*2);
 if(large){
  ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();
  ctx.beginPath();ctx.ellipse(0,0,r*1.47,r*.224,0,0,Math.PI);ctx.lineWidth=.106*r;ctx.strokeStyle='#19092e58';ctx.stroke();ctx.restore();
  rings(r,true,i);
 }
 ctx.restore()
}
function render(){
 if(!width||el("flight").hidden)return;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.drawImage(backdrop,0,0,width,height);
 for(const [x,y,r] of stars){
  ctx.globalAlpha=.5+.4*sin(x+time*1.8);ctx.fillStyle='#dfedff';
  ctx.fillRect(x-r,y-.45,r*2,.9);ctx.fillRect(x-.45,y-r,.9,r*2)
 }
 ctx.globalAlpha=1;
 let t=(time+1)%9;
 if(t<2&&!paused){
  const x=width*(.94-t*.25),y=oy+h*(.05+t*.22);
  const trail=ctx.createLinearGradient(x,y,x+127,y-59);
  trail.addColorStop(0,'#fff3d9');trail.addColorStop(1,'#fff3d900');
  ctx.strokeStyle=trail;ctx.globalAlpha=sin(t*Math.PI/2);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+127,y-59);ctx.stroke();ctx.globalAlpha=1
 }
 ctx.save();ctx.translate(ox,oy);
 let [cx,cy,r]=layout[0];
 ctx.save();ctx.translate(cx,cy);ctx.rotate(-.39);
 for(let k=0;k<3;k++){
  ctx.beginPath();ctx.ellipse(0,0,r*(1.58+k*.37),r*(1.09+k*.145),0,0,tau);
  ctx.strokeStyle=['#c6aff633','#bca9f824','#c5c0ff14'][k];ctx.lineWidth=1;ctx.stroke();
  let a=time*(.22-k*.036)+k*2;
  const x=r*(1.58+k*.37)*cos(a),y=r*(1.09+k*.145)*sin(a);
  glow(x,y,9,'#ffd7ae99');ctx.fillStyle='#ffeece';ctx.beginPath();ctx.arc(x,y,2.1,0,tau);ctx.fill()
 }
 ctx.restore();
 if(transition){
  const {from,end,start}=transition,u=min(1,(time-start)/.77),v=u*u*(3-2*u);
  positions=end.map((p,i)=>p.map((n,j)=>mix(from[i][j],n,v)+(j===1?sin(v*Math.PI)*w*.12*(i===active?-1:1):0)));
  if(u===1)transition=null
 }
 for(const i of [0,1,2,3].sort((a,b)=>positions[a][2]-positions[b][2])){
  let [x,y,size]=positions[i],b=buttons[i];
  y+=sin(time*.6+i*3)*min(7,size*.15);x+=cos(time*.44+i)*4;
  b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--d',max(40,size*2)+'px');b.style.zIndex=i===active?2:1;
  planet(i,x,y,size)
 }
 ctx.restore()
}
function tick(now){
 if(now-prev>=32){
  time+=min(.07,(now-prev)/1000);prev=now;render()
 }
 frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame);
 if(visible&&!paused&&!document.hidden&&!el("flight").hidden){prev=performance.now();frame=requestAnimationFrame(tick)}
 el('motion').textContent=paused?'▷':'II';
 el('motion').title=paused?'Play space animation':'Pause space animation';
 el('motion').setAttribute('aria-label',el('motion').title)
}
el('motion').onclick=()=>{
 paused=!paused;if(paused&&transition){positions=transition.end;transition=null;render()}sync()
};
reduced.addEventListener('change',()=>{paused=reduced.matches;positions=destinations();transition=null;render();sync()});
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
new ResizeObserver(()=>{resize();sync()}).observe(host);
updateLabels();resize();sync();
})();
