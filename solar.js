(()=>{
'use strict';
const worlds=[...document.querySelectorAll('.world')],radio=el('turntable');
const root=document.documentElement;
let state='idle',controller,connected=false,timeout;
function animate(){
 const still=root.classList.contains('still');
 for(const world of worlds){
  const key=world.querySelector('[data-tour]').dataset.tour;
  world.querySelector('img').src='assets/tour-'+key+(still?'-still':'')+'.svg'
 }
 const suffix=still||state==='paused'||state==='buffering'?'-still':'';
 radio.style.setProperty('--wave','url("assets/radio-wave'+suffix+'.svg")')
}
new MutationObserver(animate).observe(root,{attributes:true,attributeFilter:['class']});
animate();
for(const world of worlds){
 const card=world.querySelector('[data-tour]'),route=tours[card.dataset.tour];
 card.onpointermove=e=>{
  if(e.pointerType==='touch'||root.classList.contains('still'))return;
  const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  for(const [prop,value] of Object.entries({rx:(.5-y)*10+'deg',ry:(x-.5)*12+'deg',px:x*100+'%',py:y*100+'%'}))card.style.setProperty('--'+prop,value)
 };
 route.forEach(([id],index)=>{
  const button=document.createElement('button'),number=document.createElement('span');
  number.textContent='0'+(index+1);button.append(number,projects[id][2]);
  button.onclick=()=>preview(id,route,index);
  world.querySelector('.stops').append(button)
 })
}
for(const b of el('colors').children)b.onclick=()=>{
 radio.style.setProperty('--hue',b.dataset.hue+'deg');
 for(const other of el('colors').children)other.setAttribute('aria-pressed',other===b);
 tone(340+Number(b.dataset.hue))
};
const host=el('player'),play=el('listenRadio'),signal=el('signal'),clock=el('timecode');
const id='0HzUoaXUOstEyMg3uyMFxD';
function stamp(ms){
 const sec=Math.max(0,Math.floor(ms/1000));
 return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
}
function render(next){
 if(next===state)return;
 state=next;
 signal.textContent={playing:'PLAYING',buffering:'BUFFERING',paused:'PAUSED',ready:'SPOTIFY PLAYLIST'}[state];
 const running=state==='playing'||state==='buffering';
 play.textContent=running?'II':'▶︎';
 play.setAttribute('aria-label',running?'Pause Spotify':'Play Spotify');
 animate()
}
function fallback(){
 if(connected)return;
 clearTimeout(timeout);controller=null;
 const frame=document.createElement('iframe');
 frame.src='https://open.spotify.com/embed/playlist/'+id+'?theme=0';
 frame.title='Taham’s Spotify playlist';frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
 host.replaceChildren(frame);clock.textContent='Play from the Spotify player below';
 play.textContent='↓';play.setAttribute('aria-label','Go to Spotify player')
}
play.onclick=()=>{
 if(!connected){host.scrollIntoView({block:'center'});host.querySelector('iframe')?.focus();return}
 controller.togglePlay()
};
window.onSpotifyIframeApiReady=api=>{
 const mount=el('spotifyMount');if(!mount)return;
 try{
  api.createController(mount,{uri:'spotify:playlist:'+id,width:'100%',height:352},embed=>{
   if(!host.querySelector('iframe'))return;
   controller=embed;host.querySelector('iframe').title='Taham’s Spotify playlist';
   const ready=()=>{
    if(controller!==embed)return;
    clearTimeout(timeout);connected=true;
    if(state==='idle')render('ready')
   };
   embed.addListener('ready',ready);
   embed.addListener('playback_update',({data})=>{
    if(controller!==embed||!data)return;
    ready();
    if(data.duration>0&&Number.isFinite(data.position))clock.textContent=stamp(data.position)+' / '+stamp(data.duration);
    if(data.isPaused&&state==='ready'&&!data.position)return;
    render(data.isPaused?'paused':data.isBuffering?'buffering':'playing')
   })
  })
 }catch{fallback()}
};
new IntersectionObserver(([entry],observer)=>{
 if(!entry.isIntersecting)return;
 observer.disconnect();
 const script=document.createElement('script');
 script.src='https://open.spotify.com/embed/iframe-api/v1';script.async=true;
 script.onerror=fallback;timeout=setTimeout(fallback,15000);
 document.body.append(script)
},{rootMargin:'600px'}).observe(host)
})();
