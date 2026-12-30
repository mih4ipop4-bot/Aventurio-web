import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
export function NotFoundPage(){const{t}=useTranslation();return <section className="section-page"><div className="section-illustration" aria-hidden="true">🧭</div><h1>{t('notFound.title')}</h1><p className="section-description">{t('notFound.description')}</p><Link className="start-button" to="/">{t('notFound.home')}</Link></section>}
