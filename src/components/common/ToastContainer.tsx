'use client'

import { ToastMessage } from './useToast'
import Toast from './Toast'

interface ToastContainerProps {
  messages: ToastMessage[]
  onClose: (id: string) => void
}

export default function ToastContainer({ messages, onClose }: ToastContainerProps) {
  return (
    <div className="toast-container">
      {messages.map((message) => (
        <Toast key={message.id} message={message} onClose={onClose} />
      ))}
    </div>
  )
}
