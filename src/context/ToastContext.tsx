'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useToast, ToastMessage } from '@/components/common/useToast'

interface ToastContextType {
  toasts: ToastMessage[]
  addToast: (message: Omit<ToastMessage, 'id'>) => string
  removeToast: (id: string) => void
  showSuccess: (title: string, message?: string) => string
  showError: (title: string, message?: string) => string
  showWarning: (title: string, message?: string) => string
  showInfo: (title: string, message?: string) => string
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const toast = useToast()

  return (
    <ToastContext.Provider value={toast}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToastContext() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToastContext must be used within a ToastProvider')
  }
  return context
}
