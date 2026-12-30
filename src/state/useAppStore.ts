import { create } from 'zustand'

type AppState = {
  activeProfileId: string | null
  language: 'ro' | 'en'
  setActiveProfile: (id: string | null) => void
  setLanguage: (language: 'ro' | 'en') => void
}

export const useAppStore = create<AppState>((set) => ({
  activeProfileId: null,
  language: 'ro',
  setActiveProfile: (activeProfileId) => set({ activeProfileId }),
  setLanguage: (language) => set({ language })
}))
