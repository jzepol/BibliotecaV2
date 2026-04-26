'use client'

import { useEffect, useState } from 'react'
import '@/styles/components/Toast.css'
import { ToastMessage } from './useToast'

interface ToastProps {
  message: ToastMessage
  onClose: (id: string) => void
}

export default function Toast({ message, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const duration = message.duration || 5000
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => onClose(message.id), 300)
    }, duration)

    return () => clearTimeout(timer)
  }, [message.id, message.duration, onClose])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => onClose(message.id), 300)
  }

  const getIcon = () => {
    switch (message.type) {
      case 'success': return '✅'
      case 'error': return '❌'
      case 'warning': return '⚠️'
      case 'info': return 'ℹ️'
      default: return 'ℹ️'
    }
  }

  return (
    <div className={`toast toast-${message.type} ${isVisible ? 'toast-visible' : 'toast-hidden'}`}>
      <div className="toast-icon">{getIcon()}</div>
      <div className="toast-content">
        <div className="toast-title">{message.title}</div>
        {message.message && (
          <div className="toast-message">{message.message}</div>
        )}
      </div>
      <button className="toast-close" onClick={handleClose}>
        ×
      </button>
    </div>
  )
}
