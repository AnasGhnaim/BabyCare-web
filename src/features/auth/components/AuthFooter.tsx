import { Link } from 'react-router-dom'

/** "Question? Link" line under an auth form. */
export const AuthFooter = ({ question, to, label }: { question: string; to: string; label: string }) => (
  <p className="text-center text-sm text-muted-foreground">
    {question}{' '}
    <Link to={to} className="font-medium text-primary hover:underline">
      {label}
    </Link>
  </p>
)
