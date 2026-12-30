export function isSpeechAvailable():boolean{
 return typeof window!=='undefined'&&typeof window.speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined'
}
export function stopSpeech():void{
 if(isSpeechAvailable())window.speechSynthesis.cancel()
}
export function speakText(text:string,language:'ro'|'en',onFinish?:()=>void):boolean{
 if(!isSpeechAvailable())return false
 try{
  window.speechSynthesis.cancel()
  const utterance=new SpeechSynthesisUtterance(text)
  utterance.lang=language==='en'?'en-US':'ro-RO'
  utterance.rate=0.9
  utterance.pitch=1
  utterance.onend=()=>onFinish?.()
  utterance.onerror=()=>onFinish?.()
  window.speechSynthesis.speak(utterance)
  return true
 }catch{return false}
}
