// The original #launch anchor still works for older links.
const askLeo=(()=>{
 const question=el('question'),links=el('links'),face=el('leo');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer,last=-1,busy=false,version=0,prior='',speech;
 const booth=document.querySelector('.booth'),reply=el('answer'),synth=window.speechSynthesis;
 const initial=reply.textContent;
 function stopVoice(){
  if(speech){speech.onend=speech.onerror=null;synth.cancel();speech=null}
  el('listen').textContent='Read aloud';clearTimeout(timer);idle()
 }
 function idle(){
  booth.classList.remove('activeVoice');face.src=reduced.matches?'assets/leo-cat-still.svg':'assets/leo-cat.svg';
  el('status').textContent='ONLINE'
 }
 reduced.addEventListener('change',idle);idle();
 const names=[/escape network|shortest path|dijkstra|graph|network flow/,/matinee|cinema|movie/,/warrior|nescon|stone golem/,/campus\s*tra|marketplace|escrow|wallet/,/living vault|\baria\b|heap|avl|tree/,/orbit[ -]?ask/,/relay|telegram/,/nexus|super flap|grid lock/,/otaku|anime/,/tab[ -]?cat|extension/,/frost|snowball|snow bros|boss/,/daybreak|morning|weather/,/salvo|battleship/];
 function link(text,href){
  const a=document.createElement('a');a.className='chip';a.href=href;a.textContent=text;links.append(a)
 }
 function respond(text,ids=[]){
  reply.textContent=text;reply.classList.remove('incoming');void reply.offsetWidth;reply.classList.add('incoming');
  for(const i of ids)button('links',projects[i][2]+' ↗',()=>preview(i));
  if(ids.length===1){
   last=ids[0];link('Source code ↗',gh+projects[last][1])
  }else last=-1;
  tone(425);clearTimeout(timer);
  if(!reduced.matches){
   booth.classList.add('activeVoice');face.src='assets/leo-cat.svg#talk';el('status').textContent='ANSWERING';
   timer=setTimeout(idle,Math.min(6500,1200+text.length*24))
  }
 }
 function quick(raw){
  const q=raw.toLowerCase().trim();
  if(!q)return;
  el('asked').textContent='You › '+raw.trim();links.replaceChildren();
  if(/hint|five.minute|5.minute|how (do|can|to).*escape|solve.*puzzle|escape route/.test(q)){
   link('Play the mission ↓','#mission');
   return respond(/hint/.test(q)?'Go to B first. From there, compare the direct road to the exit with the detour through A.':'Vault → B → A → Exit takes 2 + 1 + 2 = 5 minutes. Starting at A costs four minutes and leaves too little time for the last road.',[0])
  }
  if(/contact|reach taham|hire|email address/.test(q)){
   link('Leave a public note ↗',gh+'tahamrahim0-gif/issues/new');
   return respond('You can reach Taham through a public GitHub issue. Keep personal details out of your message.')
  }
  let i=names.findIndex(pattern=>pattern.test(q));
  if(/two vault|compare.*vault|vault.*differ/.test(q)||i<0&&/vault|heist/.test(q))return respond('Escape Network puts you in charge of getaway routes. The Living Vault gives you 20 tree and heap puzzles with ARIA as your guide.',[0,4]);
  if(i<0&&last>=0&&/\b(it|that|this|more|source|stack|built with)\b/.test(q))i=last;
  if(i===3&&/pay|hold|refund|money|disput|escrow/.test(q))return respond('CampusTrade holds simulated PKR until the buyer confirms receipt. If the seller declines, the buyer gets a refund. An administrator can settle a dispute. No real money changes hands.',[3]);
  if(i>=0){
   const [,,name,stack,summary]=projects[i];
   if(i===0)link('Try the puzzle ↓','#mission');
   return respond(name+' uses '+stack.replace(' · NESCON 26','').replaceAll(' · ',' and ')+'. '+summary+' '+(i===10?'The intro is followed by the final boss and the level 5 fight in the gallery.':details[i]),[i])
  }
  const tech=['c++','sfml','python','django','javascript','node.js','figma','n8n','fastapi','postgresql','raylib','gemini'].find(k=>q.includes(k));
  if(tech){
   const ids=projects.flatMap((p,j)=>p[3].toLowerCase().includes(tech)?[j]:[]);
   return respond('Here are the projects using '+tech+'. Pick one to see its screenshots and code.',tech==='python'?[3,5]:tech==='javascript'?[1,9]:ids)
  }
  const category=/game|play|arcade/.test(q)?'Games':/web|website/.test(q)?'Web':/automati|workflow|bot/.test(q)?'Automation':/design/.test(q)?'Design':'';
  if(category)return respond('Pick a project to open its gallery. You can also ask me about it by name.',projects.flatMap((p,j)=>p[0]===category?[j]:[]));
  if(/skill|language|technolog|tools|stack/.test(q))return respond('Taham builds games with C++ and SFML or raylib. His web projects use Django, Node.js and FastAPI. He also works with n8n and Figma.',[10,3,6]);
  if(/music|spotify|playlist/.test(q)){link('Open Orbital Radio ↓','#radio');return respond('Taham’s Spotify playlist is in Orbital Radio.')}
  if(/black hole|planet|ring/.test(q)){link('Back to orbit ↑','#top');return respond('Drag the gold rings to tilt them, or switch to Planets and select the central planet to explore its projects.')}
  if(/taham|about you|who are you|^hi\b|hello|portfolio|project|github|recommend/.test(q)){
   link('All projects ↓','#projects');link('GitHub ↗',gh.slice(0,-1));
   return respond('I’m Leo, Taham Rahim’s ASCII guide. Taham builds games, web apps and automations. There are '+projects.length+' projects here. I’d start with Vault Heist for algorithms or Matinee for cinema listings in Pakistan.',[0,1])
  }
  respond('I only know this portfolio. Try asking “What is CampusTrade?” or “Which games use C++?”')
 }
 const topics={
  vault:'How do the two Vault Heist games differ?',
  campus:'How does CampusTrade handle payments?',
  tools:'Which tools does Taham use?',
  games:'Which games did Taham build?',
  intro:'Who is Taham?'
 };
 const bio='Taham Rahim builds C++ games, web apps for everyday life in Pakistan, automation and interface designs. His public handle is tahamrahim0-gif. Orbital Arcade is his space portfolio with 13 projects, 6 games, 4 web projects, 2 workflows and 1 design. Contact via public GitHub issue. No other personal facts are supplied.';
 const extra=[
  'Sequel to The Living Vault. 10 missions in 5 acts. 67 algorithm checks and three playthroughs. Graphs, shortest paths and network flow.',
  'City showtimes in Pakistan, film and TV ratings, streaming, trailers, reviews and watchlists.',
  'Made for NESCON 26.',
  'FAST-NUCES student marketplace team project. Python and Django. No real payments. Demo PKR only. Seller refusal refunds buyer.',
  'First Vault Heist game. 20 missions on trees and heaps.',
  'Python, JavaScript and Gemini. Streamed text with optional API key.'
 ];
 const facts=projects.map((p,i)=>[p[2]+' uses '+p[3].replace(' · NESCON 26','').replaceAll(' · ',' and ')+'.',i===3?'CampusTrade lets FAST students list used items, message sellers and arrange campus handovers.':p[4],details[i],extra[i]].filter(Boolean).join(' '));
 function archive(){
  if(!prior)return;
  const row=document.createElement('p'),bold=document.createElement('strong');
  bold.textContent=prior;row.append(bold,document.createElement('br'),reply.textContent);
  const log=el('log');log.prepend(row);if(log.childElementCount>8)log.lastChild.remove();
  el('memory').hidden=false
 }
 async function ask(raw){
  raw=raw.trim();if(!raw||busy)return;
  stopVoice();archive();const history=prior;prior=raw;
  const q=raw.toLowerCase();
  if(!brain.online()||/hint|five.minute|contact|phone|password|address|email|spotify|playlist/.test(q))return quick(raw);
  busy=true;const token=++version;
  el('ask').querySelector('button').disabled=true;
  el('asked').textContent='You › '+raw;links.replaceChildren();reply.textContent='Checking Taham’s projects…';
  el('status').textContent='THINKING';booth.classList.add('activeVoice');
  let ids=names.flatMap((rx,i)=>rx.test(q)?[i]:[]);
  if(/vault|heist/.test(q)&&!ids.length)ids=[0,4];
  if(!ids.length&&last>=0&&/\b(it|its|this|that|more|same|they|those)\b/.test(q))ids=[last];
  const context=ids.length?ids.map(i=>facts[i]):[bio,...projects.map(p=>p[2]+' '+p[3]+' '+p[4])];
  const result=await brain.answer(raw,context.join('\n'),ids.length?'':history);
  if(token!==version)return;
  busy=false;idle();el('ask').querySelector('button').disabled=false;
  // Reject novel claims and links, then fall back to the curated guide.
  const words=s=>s.toLowerCase().match(/[a-z0-9+#]+/g)||[];
  const terms=new Set(words(context.join(' ')+' a an on the with its at for of uses using has that and it is to be can lets where in by this are as from or he includes built you your about his taham rahim'));
  const grounded=words(result).length>=4&&words(result).every(w=>terms.has(w));
  if(!grounded&&result&&ids.length===1){
   const key=new Set(words(result).filter(w=>w.length>3));
   const scores=facts[ids[0]].split(/(?<=\.) /).map(sentence=>[words(sentence).filter(w=>key.has(w)).length,sentence]);
   const [hits,match]=scores.sort((a,b)=>b[0]-a[0])[0];
   if(hits>=2)return respond(match,ids)
  }
  if(!grounded||!result||/i (do not|don.t) know|incomplete|more information|https?:|@\w+\.|<\|/.test(result))return quick(raw);
  if(!ids.length)ids=projects.flatMap((p,i)=>result.toLowerCase().includes(p[2].toLowerCase())?[i]:[]);
  respond(result,ids.slice(0,3))
 }
 el('ask').onsubmit=e=>{e.preventDefault();if(!busy){ask(question.value);question.value=''}};
 for(const prompt of [topics.intro,'Show me Frostbound','Vault hint','Compare Vault Heist games'])button('prompts',prompt,()=>ask(prompt));
 el('clearChat').onclick=()=>{
  if(busy)brain.reset();version++;busy=false;stopVoice();last=-1;prior='';
  el('ask').querySelector('button').disabled=false;question.value='';el('log').replaceChildren();el('memory').hidden=true;el('memory').open=false;
  links.replaceChildren();el('asked').textContent='';reply.textContent=initial;question.focus()
 };
 el('listen').hidden=!synth;
 el('listen').onclick=()=>{
  if(busy)return;
  if(speech)return stopVoice();
  stopVoice();speech=new SpeechSynthesisUtterance(reply.textContent);
  const local=synth.getVoices().find(v=>v.localService&&v.lang.startsWith('en'));
  if(local)speech.voice=local;
  speech.onend=speech.onerror=()=>{speech=null;stopVoice()};
  if(!reduced.matches){face.src='assets/leo-cat.svg#talk';booth.classList.add('activeVoice')}
  el('status').textContent='SPEAKING';el('listen').textContent='Stop reading';synth.speak(speech)
 };
 const portrait=document.querySelector('.portrait');
 portrait.onpointermove=e=>{
  if(reduced.matches)return;
  const b=portrait.getBoundingClientRect();
  face.style.setProperty('--x',24*((e.clientX-b.left)/b.width-.5)+'deg');
  face.style.setProperty('--y',24*(.5-(e.clientY-b.top)/b.height)+'deg')
 };
 portrait.onpointerleave=()=>face.removeAttribute('style');
 portrait.onclick=()=>ask('Tell me about '+projects[Math.floor(Math.random()*projects.length)][2]);
 el('discuss').onclick=()=>{
  el('preview').close();location.hash='launch';
  el('launch').scrollIntoView();ask('Tell me about '+projects[selected][2])
 };
 projects.forEach((project,i)=>{
  const label='Tell me about '+project[2];
  topics[project[1]]=label;
  button('choices',project[2],()=>{el('directory').open=false;ask(label)})
 });
 const topic=new URLSearchParams(location.search).get('ask');
 if(Object.hasOwn(topics,topic))ask(topics[topic]);
 return ask
})();
