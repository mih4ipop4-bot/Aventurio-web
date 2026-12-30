import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

void i18n.use(initReactI18next).init({
  resources: {
    ro: { translation: {
      tagline: 'O lume întreagă de descoperit',
      explore: 'Hai să explorăm',
      home: 'Acasă',
      games: 'Jocuri istețe',
      learning: 'Învățare',
      creative: 'Atelier creativ',
      stories: 'Povești',
      faith: 'Colțul credinței',
      parents: 'Părinți'
    } },
    en: { translation: {
      tagline: 'A whole world to discover',
      explore: 'Let’s explore',
      home: 'Home',
      games: 'Clever games',
      learning: 'Learning',
      creative: 'Creative studio',
      stories: 'Stories',
      faith: 'Faith corner',
      parents: 'Parents'
    } }
  },
  lng: 'ro',
  fallbackLng: 'ro',
  interpolation: { escapeValue: false }
})

export default i18n
