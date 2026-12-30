import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

type AppState = {
  activeProfileId: string | null
  language: 'ro' | 'en'
  setActiveProfile: (id: string | null) => void
  setLanguage: (language: 'ro' | 'en') => void
}

export const useAppStore = create<AppState>()(persist((set) => ({
  activeProfileId: null,
  language: 'ro',
  setActiveProfile: (activeProfileId) => set({ activeProfileId }),
  setLanguage: (language) => set({ language })
}), {
  name: 'aventurio-ui-preferences',
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({ activeProfileId: state.activeProfileId, language: state.language })
}))
