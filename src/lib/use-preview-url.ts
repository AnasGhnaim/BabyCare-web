import { useEffect, useState } from 'react'

/** A URL to show an image field's value: the saved URL, or a temporary one for a picked File. */
export function usePreviewUrl(value: File | string | null | undefined) {
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!(value instanceof File)) return setFileUrl(null)
    const url = URL.createObjectURL(value)
    setFileUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [value])
  return value instanceof File ? fileUrl : (value ?? null)
}
