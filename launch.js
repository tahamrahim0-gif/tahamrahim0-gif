// The original #launch anchor still works for older links.
const askLeo=(()=>{
 const question=el('question'),links=el('links'),face=el('leo');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer,last=-1;
 function idle(){
  face.src=reduced.matches?'assets/leo-still.svg':'assets/leo.svg';
  el('status').textContent='ONLINE'
 }
 reduced.addEventListener('change',idle);idle();
 const names=[/escape network|shortest path|dijkstra|graph|network flow/,/matinee|cinema|movie/,/warrior|nescon|stone golem/,/campus\s*tra|marketplace|escrow|wallet/,/living vault|\baria\b|heap|avl|tree/,/orbit[ -]?ask/,/relay|telegram/,/nexus|super flap|grid lock/,/otaku|anime/,/tab[ -]?cat|extension/,/frost|snowball|snow bros|boss/,/daybreak|morning|weather/,/salvo|battleship/];
 function link(text,href){
  const a=document.createElement('a');a.className='chip';a.href=href;a.textContent=text;links.append(a)
 }
 function respond(text,ids=[]){
  el('answer').textContent=text;
  for(const i of ids)button('links',projects[i][2]+' ↗',()=>preview(i));
  if(ids.length===1){
   last=ids[0];link('Source code ↗',gh+projects[last][1])
  }else last=-1;
  tone(425);clearTimeout(timer);
  if(!reduced.matches){
   face.src='assets/leo.svg#talk';el('status').textContent='ANSWERING';
   timer=setTimeout(idle,Math.min(6500,1200+text.length*24))
  }
 }
 function ask(raw){
  const q=raw.toLowerCase().trim();
  if(!q)return;
  el('asked').textContent='You › '+raw.trim();links.replaceChildren();
  if(/hint|five.minute|5.minute|how (do|can|to).*escape|solve.*puzzle|escape route/.test(q)){
   link('Play the mission ↑','#mission');
   return respond(/hint/.test(q)?'Go to B first. From there, compare the direct road to the exit with the detour through A.':'Vault → B → A → Exit takes 2 + 1 + 2 = 5 minutes. Starting at A costs four minutes and leaves too little time for the last road.',[0])
  }
  if(/contact|reach taham|hire|email address/.test(q)){
   link('Leave a public note ↗',gh+'tahamrahim0-gif/issues/new');
   return respond('You can reach Taham through a public GitHub issue. Keep personal details out of your message.')
  }
  let i=names.findIndex(pattern=>pattern.test(q));
  if(i<0&&/vault|heist/.test(q))return respond('Escape Network puts you in charge of getaway routes. The Living Vault gives you 20 tree and heap puzzles with ARIA as your guide.',[0,4]);
  if(i<0&&last>=0&&/\b(it|that|this|more|source|stack|built with)\b/.test(q))i=last;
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
   link('All projects ↑','#projects');link('GitHub ↗',gh.slice(0,-1));
   return respond('I’m Leo, Taham Rahim’s ASCII guide. Taham builds games, web apps and automations. There are '+projects.length+' projects here. I’d start with Vault Heist for algorithms or Matinee for cinema listings in Pakistan.',[0,1])
  }
  respond('I only know this portfolio. Try asking “What is CampusTrade?” or “Which games use C++?”')
 }
 el('ask').onsubmit=e=>{e.preventDefault();ask(question.value);question.value=''};
 for(const prompt of ['Who is Taham?','Show me Frostbound','Vault hint','Web apps'])button('prompts',prompt,()=>ask(prompt));
 return ask
})();
