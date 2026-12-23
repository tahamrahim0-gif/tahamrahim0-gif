const brain=(()=>{
 const control=el('ai'),note=el('notice'),mode=el('mode');
 const optional='Optional Qwen model download · about 550 MB';
 let engine='',worker,session,native=false,timeout,finish,serial=0;
 const system='You are Leo. Read the facts. Answer using only words found in the facts. Copy the most relevant sentence exactly. Do not add details. If unknown say "I do not know."';
 function reset(message=optional){
  serial++;clearTimeout(timeout);worker?.terminate();session?.destroy();session=null;worker=null;
  engine='';control.textContent='Enable local AI';mode.textContent='INSTANT GUIDE';note.textContent=message;
  finish?.('');finish=null
 }
 function fail(){reset('AI unavailable. Instant answers still work. Retry on a supported device or connection.')}
 function ready(name){
  clearTimeout(timeout);engine=name;mode.textContent='AI ONLINE';note.textContent=name+' · Runs on this device';control.textContent='Turn off AI'
 }
 if(window.LanguageModel)LanguageModel.availability().then(state=>{
  if(state==='available'&&!engine){native=true;note.textContent='Your browser already has an AI model.'}
 }).catch(()=>{});
 control.onclick=async()=>{
  if(engine){reset(native?'Use the built-in browser model.':optional);return}
  const token=++serial;
  engine='loading';mode.textContent='CONNECTING';control.textContent='Cancel';note.textContent='Preparing the local model…';
  timeout=setTimeout(fail,360000);
  try{
   if(native){
    const local=await LanguageModel.create({initialPrompts:[{role:'system',content:system}]});
    if(token!==serial){local.destroy();return}
    session=local;ready('Browser AI');return
   }
   worker=new Worker('model.js',{type:'module'});
   worker.onerror=fail;
   worker.onmessage=({data})=>{
    if(token!==serial)return;
    if(data.failed)return fail();
    if(data.ready)return ready('Qwen 2.5');
    if(data.percent!=null)note.textContent='Loading Qwen · '+data.percent+'%';
    if(data.answer){finish?.(data.answer);finish=null}
   };
   worker.postMessage({load:true})
  }catch{if(token===serial)fail()}
 };
 async function answer(raw,context,history){
  if(!engine||engine==='loading')return '';
  const prompt='Facts: '+context+(history?'\nEarlier topic: '+history:'')+'\nQuestion: '+raw;
  const token=serial;
  timeout=setTimeout(fail,120000);
  try{
   if(session){
    const copy=await session.clone();
    try{return await copy.prompt(prompt)}finally{copy.destroy()}
   }
   return await new Promise(resolve=>{
    finish=resolve;worker.postMessage({messages:[{role:'system',content:system},{role:'user',content:prompt}]})
   })
  }catch{if(token===serial)fail();return ''}
  finally{if(token===serial)clearTimeout(timeout)}
 }
 return {answer,reset,online:()=>!!engine&&engine!=='loading'}
})();
