// Isolate model download and generation so the scene and controls stay responsive.
let pipe;
self.onmessage=async({data})=>{
 try{
  if(data.load){
   const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js');
   env.allowLocalModels=false;
   env.backends.onnx.wasm.numThreads=1;
   pipe=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
    device:'wasm',dtype:'q8',progress_callback:e=>{
     if(e.status==='progress'&&e.file.endsWith('.onnx'))self.postMessage({percent:Math.floor(e.progress)})
    }
   });
   self.postMessage({ready:true});return
  }
  const [result]=await pipe(data.messages,{max_new_tokens:115,do_sample:false,repetition_penalty:1.12});
  const answer=result.generated_text.at(-1).content.trim();
  if(!answer)throw Error();
  self.postMessage({answer})
 }catch{self.postMessage({failed:true})}
};
