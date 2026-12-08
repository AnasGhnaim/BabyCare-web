import { useTranslation } from 'react-i18next'

/** Thumbnails; each opens the full photo in a new tab. */
export function ActivityPhotos({ urls }: { urls: string[] }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-wrap gap-2">
      {urls.map((url, i) => {
        const label = t('activities.photo', { n: i + 1, total: urls.length })
        return (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="block size-20 overflow-hidden rounded-lg border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img src={url} alt={label} loading="lazy" className="size-full object-cover" />
          </a>
        )
      })}
    </div>
  )
}
