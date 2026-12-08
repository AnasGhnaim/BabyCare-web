/** A color chip with its hex, for read-only views. */
export function ColorSwatch({ color }: { color: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="size-5 shrink-0 rounded-md border" style={{ backgroundColor: color }} aria-hidden />
      <bdi dir="ltr" className="font-mono text-sm uppercase">
        {color}
      </bdi>
    </span>
  )
}
