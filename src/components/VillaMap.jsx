import { site, villas } from '../lib/content'
import { useLocale } from '../lib/locale'
import { Link } from '../lib/router'
import Photo from './Photo'

// The aerial photo shows the whole estate; the list below it leads into each villa.
export default function VillaMap() {
  const { p, t } = useLocale()

  return (
    <div className="villa-map">
      <div className="villa-map-figure">
        <Photo file={site.map_photo} sizes="(min-width: 1200px) 1000px, 100vw" />
      </div>

      <ul className="villa-index">
        {villas.map(v => (
          <li key={v.id} style={{ '--villa': v.color?.main }}>
            <Link to={`/villa/${v.id}`}>
              <Photo file={v.cover} sizes="96px" className="villa-index-photo" />
              <span className="villa-index-text">
                <span className="villa-index-name display">{p(v.name)}</span>
                <span className="villa-index-meta">
                  {p(v.specs?.[0]?.value)}
                  {v.pets && <> ・ {t('villas.pets_yes')}</>}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
