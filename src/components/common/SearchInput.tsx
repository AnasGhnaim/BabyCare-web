import { Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  label: string
}

/**
 * Keeps its own draft: `value` usually lives in the URL, which updates asynchronously,
 * and binding the input to it directly drops characters during fast typing.
 */
export function SearchInput({ value, onChange, label }: SearchInputProps) {
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  // Follow outside changes (e.g. filters cleared), but never while the user types.
  useEffect(() => {
    if (document.activeElement !== inputRef.current) setDraft(value)
  }, [value])

  return (
    <div className="relative w-full sm:max-w-xs">
      <Search
        className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground"
        aria-hidden
      />
      <Input
        ref={inputRef}
        type="search"
        className="ps-9"
        value={draft}
        placeholder={label}
        aria-label={label}
        onChange={(event) => {
          setDraft(event.target.value)
          onChange(event.target.value)
        }}
      />
    </div>
  )
}
