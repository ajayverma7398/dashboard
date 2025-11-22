'use client'

import { createContext, useContext, useRef, ReactNode } from 'react'

interface NavbarContextType {
  onAddUser: () => void
  setOnAddUser: (callback: () => void) => void
}

const NavbarContext = createContext<NavbarContextType | undefined>(undefined)

export function NavbarProvider({ children }: { children: ReactNode }) {
  const onAddUserRef = useRef<() => void>(() => {})

  const setOnAddUser = (callback: () => void) => {
    onAddUserRef.current = callback
  }

  const onAddUser = () => {
    onAddUserRef.current()
  }

  return (
    <NavbarContext.Provider value={{ onAddUser, setOnAddUser }}>
      {children}
    </NavbarContext.Provider>
  )
}

export function useNavbar() {
  const context = useContext(NavbarContext)
  if (context === undefined) {
    throw new Error('useNavbar must be used within a NavbarProvider')
  }
  return context
}
