import { Logo } from '@/components/common/Logo'

/** Shown while the first route chunk loads. */
export function SplashPage() {
  return (
    <div className="grid min-h-dvh place-items-center">
      <Logo className="size-12 animate-pulse" />
    </div>
  )
}
