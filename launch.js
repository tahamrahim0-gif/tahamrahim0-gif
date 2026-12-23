const startLaunch=(()=>{
 const display=el('ascii'),button=el('liftoff'),status=el('status');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const rocket=['     /\\     ','    /  \\    ','   /____\\   ','   | () |   ','   | TR |   ','  /| 01 |\\  ',' /_|____|_\\ ','   /_||_\\   '];
 const moon=['    .----.    ','  .\' o    \'.  ',' /  .   O   \\ ','|   O    .  |',' \\    o    / ','  \'.____.\'  '];
 const pad=['   =========   ','  / /     \\ \\  ','=/=/=======\\=\\='];
 let clock=0,mode='idle',timer,shown=false;
 function text(id,value){if(el(id).textContent!==value)el(id).textContent=value}
 function paint(){
  const cols=Math.max(34,Math.min(132,Math.floor(display.clientWidth/(parseFloat(getComputedStyle(display).fontSize)*.62))-2));
  const rows=20,screen=Array.from({length:rows},()=>Array(cols).fill(' ')),ink=screen.map(r=>r.slice());
  function stamp(lines,x,y,c){
   lines.forEach((line,j)=>{let row=y+j;if(row<0||row>=rows)return;
    for(let i=0;i<line.length;i++){let a=x+i;if(a>=0&&a<cols){screen[row][a]=line[i];ink[row][a]=c}}
   })
  }
  const flying=mode==='flight',done=mode==='orbit',elapsed=flying?Math.max(0,clock-3):0;
  const boost=done?1:Math.min(1,elapsed/5);
  const fall=Math.floor(40*boost*boost),mid=Math.floor(cols/2);
  for(let i=0;i<cols*.65;i++){
   let x=(i*i*13+23*i+7)%cols,y=(Math.floor(i*19.37)+Math.floor(fall*(i%3+1)*.5))%rows;
   stamp([(i+Math.floor(clock*2))%11===0?'+':i%6?'·':'*'],x,y,'')
  }
  stamp(moon,Math.floor(cols*.77)-5,done?3:1+Math.floor(fall*.06),'moon');
  if(!done&&fall<6){
   const hills=['     /\\       /\\         ','____/  \\_/\\_/  \\___/\\___'];
   for(let i=-6;i<cols;i+=24)stamp(hills,i,16+fall,'ground');
   stamp(pad,mid-7,17+fall,'ground');
  }
  const y=done?4:9-Math.round(6*boost*boost);
  stamp(rocket,mid-6,y,'hull');
  if(!done&&flying&&clock>=2){
   stamp(clock%2<1?[' \\|/ ','  V  ','  .  ']:[' /|\\ ',' \\|/ ','  v  '],mid-2,y+8,'flame');
   for(let i=0;i<30;i++)stamp(['.:*+'[(i+Math.floor(clock*9))%4]],mid+Math.round(Math.sin(i*17+clock)*((i%6)+1)),y+11+i%7,'flame')
  }
  if(done)stamp(['[ ORBIT ACHIEVED ]'],mid-9,16,'flame');
  let html='';
  for(let j=0;j<rows;j++){
   let last='';
   for(let i=0;i<cols;i++){
    const c=ink[j][i];if(c!==last){if(last)html+='</span>';if(c)html+='<span class="'+c+'">';last=c}
    html+=screen[j][i]===' '?' ':screen[j][i]
   }
   if(last)html+='</span>';if(j<rows-1)html+='\n'
  }
  display.innerHTML=html;
  text('status',done?'IN ORBIT':flying?(clock<3?'T−0'+Math.ceil(3-clock):'ASCENT'):'READY');
  text('stage',done?'MISSION COMPLETE':elapsed>0?'MAIN ENGINE':'ON THE PAD');
  text('altitude',String(Math.round(400*boost*boost)).padStart(3,'0')+' KM')
 }
 function schedule(){
  clearInterval(timer);paint();
  if(!shown||document.hidden||mode==='orbit'||reduce.matches)return;
  timer=setInterval(()=>{
   if(mode==='flight'){
    clock=Math.round((clock+.1)*10)/10;
    if(clock===1||clock===2||clock===3)tone(clock===3?550:220);
    if(clock>=8){finish();return}
   }else clock+=.6;
   paint()
  },mode==='flight'?100:600)
 }
 function finish(){mode='orbit';button.textContent='Launch again ↑';tone(740);schedule()}
 function start(){clock=0;mode='flight';tone(220);if(reduce.matches){finish();return}button.textContent='Skip to orbit';schedule()}
 button.onclick=()=>mode==='flight'?finish():start();
 new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;schedule()}).observe(display);
 new ResizeObserver(paint).observe(display);
 document.addEventListener('visibilitychange',schedule);
 reduce.addEventListener('change',()=>mode==='flight'&&reduce.matches?finish():schedule());
 return start
})();
