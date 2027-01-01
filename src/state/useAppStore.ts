import {create} from 'zustand'
import {persist,createJSONStorage} from 'zustand/middleware'
import {getResilientAppStorage} from './safeStorage'
type AppState={activeProfileId:string|null;language:'ro'|'en';soundEnabled:boolean;voiceEnabled:boolean;quietMode:boolean;noTimer:boolean;dyslexiaFriendly:boolean;setActiveProfile:(id:string|null)=>void;setLanguage:(language:'ro'|'en')=>void;setSoundEnabled:(enabled:boolean)=>void;setVoiceEnabled:(enabled:boolean)=>void;setQuietMode:(enabled:boolean)=>void;setNoTimer:(enabled:boolean)=>void;setDyslexiaFriendly:(enabled:boolean)=>void}
export const useAppStore=create<AppState>()(persist(set=>({
 activeProfileId:null,language:'ro',soundEnabled:true,voiceEnabled:true,quietMode:false,noTimer:false,dyslexiaFriendly:false,
 setActiveProfile:activeProfileId=>set({activeProfileId}),
 setLanguage:language=>set({language}),
 setSoundEnabled:soundEnabled=>set({soundEnabled}),
 setVoiceEnabled:voiceEnabled=>set({voiceEnabled}),
 // Quiet mode silences effects and voice everywhere they already check
 // soundEnabled/voiceEnabled; turning it off restores both.
 setQuietMode:quietMode=>set(quietMode?{quietMode,soundEnabled:false,voiceEnabled:false}:{quietMode,soundEnabled:true,voiceEnabled:true}),
 setNoTimer:noTimer=>set({noTimer}),
 setDyslexiaFriendly:dyslexiaFriendly=>set({dyslexiaFriendly})
}),{name:'aventurio-ui-preferences',storage:createJSONStorage(()=>getResilientAppStorage()),partialize:state=>({activeProfileId:state.activeProfileId,language:state.language,soundEnabled:state.soundEnabled,voiceEnabled:state.voiceEnabled,quietMode:state.quietMode,noTimer:state.noTimer,dyslexiaFriendly:state.dyslexiaFriendly})}))
