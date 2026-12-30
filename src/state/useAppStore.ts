import {create} from 'zustand'
import {persist,createJSONStorage} from 'zustand/middleware'
type AppState={activeProfileId:string|null;language:'ro'|'en';soundEnabled:boolean;setActiveProfile:(id:string|null)=>void;setLanguage:(language:'ro'|'en')=>void;setSoundEnabled:(enabled:boolean)=>void}
export const useAppStore=create<AppState>()(persist(set=>({
 activeProfileId:null,language:'ro',soundEnabled:true,
 setActiveProfile:activeProfileId=>set({activeProfileId}),
 setLanguage:language=>set({language}),
 setSoundEnabled:soundEnabled=>set({soundEnabled})
}),{name:'aventurio-ui-preferences',storage:createJSONStorage(()=>localStorage),partialize:state=>({activeProfileId:state.activeProfileId,language:state.language,soundEnabled:state.soundEnabled})}))
