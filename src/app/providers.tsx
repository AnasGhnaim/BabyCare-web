import { DirectionProvider } from '@radix-ui/react-direction'
import { QueryClientProvider } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { queryClient } from '@/lib/query-client'
import { router } from './router'

export function Providers() {
  const { i18n } = useTranslation()
  const dir = i18n.dir()
  return (
    <QueryClientProvider client={queryClient}>
      <DirectionProvider dir={dir}>
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
        <Toaster dir={dir} position="top-center" toastOptions={{ className: 'font-sans' }} />
      </DirectionProvider>
    </QueryClientProvider>
  )
}
