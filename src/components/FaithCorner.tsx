import {useTranslation} from 'react-i18next'
export function FaithCorner(){
 const{t}=useTranslation()
 return <main className="app-shell faith-page"><div className="module-intro"><span className="eyebrow">{t('faith.eyebrow')}</span><h1>{t('faith.title')}</h1><p>{t('faith.description')}</p></div><section className="faith-card prayer-card"><div className="faith-icon">🕊️</div><span className="eyebrow">{t('faith.prayerEyebrow')}</span><h2>{t('faith.prayerTitle')}</h2><p>{t('faith.prayerText')}</p></section><section className="faith-values"><h2>{t('faith.valuesTitle')}</h2><div className="value-grid"><article><span>💛</span><h3>{t('faith.kindness')}</h3><p>{t('faith.kindnessText')}</p></article><article><span>🙏</span><h3>{t('faith.gratitude')}</h3><p>{t('faith.gratitudeText')}</p></article><article><span>🤝</span><h3>{t('faith.forgiveness')}</h3><p>{t('faith.forgivenessText')}</p></article></div></section></main>
}
