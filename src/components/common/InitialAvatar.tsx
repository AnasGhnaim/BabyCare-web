import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

interface InitialAvatarProps {
  name: string
  src?: string | null
  className?: string
}

export function InitialAvatar({ name, src, className }: InitialAvatarProps) {
  return (
    <Avatar className={cn('size-10', className)} aria-hidden>
      {src && <AvatarImage src={src} alt="" />}
      <AvatarFallback className="bg-secondary font-semibold text-foreground">{name.charAt(0) || '#'}</AvatarFallback>
    </Avatar>
  )
}
