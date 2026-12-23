(()=>{
'use strict';
const root=document.documentElement,canvas=el('depth'),ctx=canvas.getContext('2d');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const stops=['top','launch','projects','mission','skills','radio'];
const labels=['Orbit','Ask Leo','Projects','Play','Tools','Music'];
const nav=stops.map((id,i)=>{
 const a=document.createElement('a');a.href='#'+id;a.setAttribute('aria-label',labels[i]);a.title=labels[i];
 const label=document.createElement('span');label.textContent=labels[i];a.append(label);el('waypoints').append(a);return a
});
const stars=Array.from({length:350},(_,i)=>({
 x:Math.random(),y:Math.random(),layer:i%3,light:.2+Math.random()*.58
}));
let width,height,frame,prev=-1,active=-1,enabled=true;
function resize(){
 width=innerWidth;height=innerHeight;
 const dpr=Math.min(devicePixelRatio,1.5);
 canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 prev=-1;schedule()
}
function draw(y){
 ctx.clearRect(0,0,width,height);
 // Distant nebulae move more slowly than the foreground stars.
 for(let i=0;i<3;i++){
  const x=width*(i===1?.96:.04),cy=((i+.55)*height-y*.18+height*6)%(height*3)-height*.5;
  const radius=Math.min(620,width*.64);
  const ink=ctx.createRadialGradient(x,cy,0,x,cy,radius);
  ink.addColorStop(0,i===1?'#90501d36':'#15467a4a');ink.addColorStop(1,'#06080d00');
  ctx.fillStyle=ink;ctx.fillRect(x-radius,cy-radius,radius*2,radius*2)
 }
 for(const s of stars){
  const z=s.layer+1,x=s.x*width,sy=(s.y*height-y*z*z*.038)%height;
  const py=sy<0?sy+height:sy;
  ctx.fillStyle=z===3?'#ffdda4':'#b1d9ff';ctx.globalAlpha=s.light*.78;
  ctx.fillRect(x,py,.55*z,.55*z);
  if(z===3&&s.light>.74){ctx.fillRect(x-2,py+.5,6,.6);ctx.fillRect(x+.5,py-2,.6,6)}
 }
 ctx.globalAlpha=1
}
function update(){
 frame=0;
 const y=Math.max(0,scrollY),end=Math.max(1,root.scrollHeight-height);
 let i=0;
 for(let j=1;j<stops.length;j++)if(el(stops[j]).getBoundingClientRect().top<height*.39)i=j;
 if(y>=end-3)i=nav.length-1;
 if(active!==i){
  active=i;nav.forEach((link,n)=>n===i?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
 }
 el('progress').style.transform='scaleX('+Math.min(1,y/end)+')';
 if(enabled&&prev!==y)draw(y);
 prev=y
}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',resize);
new ResizeObserver(schedule).observe(document.body);
const reveal=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(!e.isIntersecting)continue;
  reveal.unobserve(e.target);
  if(!enabled||e.boundingClientRect.top<0)continue;
  const card=e.target.matches('article');
  const delay=card?Math.min(170,Math.round(e.boundingClientRect.left/width*220)):0;
  e.target.animate([{opacity:.22,translate:'0 34px',scale:card?'.93':'.975'},{opacity:1,translate:'0 0',scale:'1'}],
   {duration:650,delay,easing:'cubic-bezier(.19,.85,.28,1)',fill:'backwards',id:'arrival'})
 }
},{rootMargin:'0px 0px -3% 0px'});
function trackCards(){for(const card of el('cards').children)reveal.observe(card)}
new MutationObserver(entries=>{
 for(const e of entries)for(const node of e.removedNodes)if(node.nodeType===1)reveal.unobserve(node);
 trackCards()
}).observe(el('cards'),{childList:true});
trackCards();
document.querySelectorAll('section h2,.console,.game,.kit,#tours,#radio iframe,#sectors').forEach(node=>reveal.observe(node));
function sync(){
 enabled=!el('motion').title.startsWith('Play');
 root.classList.toggle('still',!enabled);
 if(!enabled){
  document.getAnimations().filter(a=>a.id==='arrival').forEach(a=>a.cancel());
  draw(0)
 }
 prev=-1;schedule()
}
new MutationObserver(sync).observe(el('motion'),{attributes:true,attributeFilter:['title']});
resize();sync();
const cards=el('cards');
cards.addEventListener('pointermove',e=>{
 if(!enabled||!fine.matches)return;
 const card=e.target.closest('article');if(!card)return;
 const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 card.style.setProperty('--pitch',((.5-y)*8)+'deg');card.style.setProperty('--yaw',((x-.5)*9)+'deg');
 card.style.setProperty('--lightX',(x*100)+'%');card.style.setProperty('--lightY',(y*100)+'%')
});
const screen=el('magnify');
function aim(x,y){
 screen.style.setProperty('--focus',x+'% '+y+'%')
}
screen.onclick=e=>{
 const expand=screen.getAttribute('aria-pressed')!=='true';
 const box=screen.getBoundingClientRect();
 aim(e.detail?100*(e.clientX-box.left)/box.width:50,e.detail?100*(e.clientY-box.top)/box.height:50);
 screen.setAttribute('aria-pressed',expand);
 screen.setAttribute('aria-label',expand?'Restore screenshot':'Enlarge screenshot');
 screen.lastElementChild.textContent=expand?'Zoom −':'Zoom +'
};
screen.onpointermove=e=>{
 if(screen.getAttribute('aria-pressed')!=='true'||e.pointerType==='touch')return;
 const b=screen.getBoundingClientRect();aim(100*(e.clientX-b.left)/b.width,100*(e.clientY-b.top)/b.height)
};
})();
