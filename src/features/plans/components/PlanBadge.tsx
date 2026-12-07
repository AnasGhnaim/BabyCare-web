/** Plan names wear the gold premium accent. */
export const PlanBadge = ({ name }: { name: string }) => (
  <span className="inline-flex whitespace-nowrap rounded-full border border-accent/50 bg-accent/15 px-2.5 py-1 text-xs font-medium text-foreground">
    {name}
  </span>
)
