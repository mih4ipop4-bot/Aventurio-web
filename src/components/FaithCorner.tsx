import {useTranslation} from 'react-i18next'
import {ReadAloudButton} from './ReadAloudButton'
export function FaithCorner(){
 const{t}=useTranslation()
 const prayerTitle=t('faithPage.prayerTitle'),prayerText=t('faithPage.prayerText')
 return <main className="app-shell faith-page"><div className="module-intro"><span className="eyebrow">{t('faithPage.eyebrow')}</span><h1>{t('faithPage.title')}</h1><p>{t('faithPage.description')}</p></div><section className="faith-card prayer-card"><div className="faith-icon">🕊️</div><span className="eyebrow">{t('faithPage.prayerEyebrow')}</span><h2>{prayerTitle}</h2><p>{prayerText}</p><ReadAloudButton text={prayerTitle+'. '+prayerText}/></section><section className="faith-values"><h2>{t('faithPage.valuesTitle')}</h2><div className="value-grid"><article><span>💛</span><h3>{t('faithPage.kindness')}</h3><p>{t('faithPage.kindnessText')}</p></article><article><span>🙏</span><h3>{t('faithPage.gratitude')}</h3><p>{t('faithPage.gratitudeText')}</p></article><article><span>🤝</span><h3>{t('faithPage.forgiveness')}</h3><p>{t('faithPage.forgivenessText')}</p></article></div></section></main>
}
