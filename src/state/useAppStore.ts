import {create} from 'zustand'
import {persist,createJSONStorage} from 'zustand/middleware'
import {getResilientAppStorage} from './safeStorage'
type AppState={activeProfileId:string|null;language:'ro'|'en';soundEnabled:boolean;voiceEnabled:boolean;setActiveProfile:(id:string|null)=>void;setLanguage:(language:'ro'|'en')=>void;setSoundEnabled:(enabled:boolean)=>void;setVoiceEnabled:(enabled:boolean)=>void}
export const useAppStore=create<AppState>()(persist(set=>({
 activeProfileId:null,language:'ro',soundEnabled:true,voiceEnabled:true,
 setActiveProfile:activeProfileId=>set({activeProfileId}),
 setLanguage:language=>set({language}),
 setSoundEnabled:soundEnabled=>set({soundEnabled}),
 setVoiceEnabled:voiceEnabled=>set({voiceEnabled})
}),{name:'aventurio-ui-preferences',storage:createJSONStorage(()=>getResilientAppStorage()),partialize:state=>({activeProfileId:state.activeProfileId,language:state.language,soundEnabled:state.soundEnabled,voiceEnabled:state.voiceEnabled})}))
