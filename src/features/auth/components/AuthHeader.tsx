export const AuthHeader = ({ title, description }: { title: string; description: string }) => (
  <header className="space-y-1">
    <h1 className="text-2xl font-semibold">{title}</h1>
    <p className="text-muted-foreground">{description}</p>
  </header>
)
