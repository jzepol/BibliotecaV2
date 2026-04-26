'use client'

import { useToastContext } from '@/context/ToastContext'
import ToastContainer from './ToastContainer'

export default function GlobalToastContainer() {
  const { toasts, removeToast } = useToastContext()
  return <ToastContainer messages={toasts} onClose={removeToast} />
}
