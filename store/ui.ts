import create from 'zustand'

type UIState = {
  navOpen: boolean
  setNavOpen: (v: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  navOpen: false,
  setNavOpen: (v: boolean) => set({ navOpen: v })
}))
