/** A time with the person who recorded it. */
export function TimeBy({ time, by }: { time: string; by: string | null }) {
  return (
    <div className="whitespace-nowrap">
      {time}
      {by && <p className="text-xs text-muted-foreground">{by}</p>}
    </div>
  )
}
