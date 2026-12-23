const tours={
 games:[[4,'Start inside the vault. Watch how a rotation changes the shape of the tree while keeping the keys in order.'],[0,'Now leave the vault. Compare the street map with the distance table, then try the five-minute escape.'],[12,'What changes when you lose a ship? Your next turn has one fewer shot, so every hit matters.']],
 apps:[[3,'Follow a buyer from a campus listing to a handover. The wallet uses simulated funds.'],[1,'Plan a movie night in Pakistan. Check how the same title looks in the catalogue and on its detail page.'],[9,'Meet the smallest project on this tour. The cat reacts to your activity and falls asleep when you stop.']],
 ai:[[5,'Start with a single question. Orbit Ask displays a Gemini response as it arrives.'],[6,'Move from one prompt to a conversation. Relay keeps different Telegram users and topics separate.'],[11,'End with a scheduled workflow. Daybreak turns Islamabad weather and a headline into a morning email.']]
};
function goToStop(n){
 if(n>=tour.length){el('preview').close();return}
 if(n>=0)preview(tour[n][0],tour,n)
}
function startTour(key){
 if(Object.hasOwn(tours,key))preview(tours[key][0][0],tours[key],0)
}
document.querySelectorAll('[data-tour]').forEach(b=>b.onclick=()=>startTour(b.dataset.tour));
el('tourNext').onclick=()=>goToStop(step+1);
el('tourPrev').onclick=()=>goToStop(step-1);
function updateStar(id){
 const on=saved.has(projects[id][1]);
 el('saveItem').textContent=on?'★ Saved':'☆ Save';
 el('saveItem').setAttribute('aria-pressed',on)
}
el('saveItem').onclick=()=>{
 const repo=projects[selected][1];
 if(saved.has(repo))saved.delete(repo);else saved.add(repo);
 updateStar(selected);
 try{localStorage.setItem('leo-saved',JSON.stringify([...saved]))}catch{if(saved.has(repo))el('saveItem').textContent='★ Saved for this visit'}
 if(filter==='Saved')select(filter);
 tone(620)
};
el('shareItem').onclick=async()=>{
 const link=new URL(location.href);link.search='';link.hash='projects';link.searchParams.set('project',projects[selected][1]);
 try{await navigator.clipboard.writeText(link.href);el('shareItem').textContent='Link copied ✓'}
 catch{const box=el('shareFallback');box.value=link.href;box.hidden=false;box.select()}
};
const query=new URLSearchParams(location.search);
const target=projects.findIndex(p=>p[1]===query.get('project'));
if(target>=0)preview(target);else startTour(query.get('tour'));
