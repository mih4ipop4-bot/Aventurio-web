import { useTranslation } from 'react-i18next'
import { activeAgeCategory } from '../domain/ageCategories'

/** Discreet note so parents see activities follow the guide's age category. */
export function AgeCategoryBadge() {
  const { t, i18n } = useTranslation()
  const category = activeAgeCategory()
  const label = i18n.resolvedLanguage?.startsWith('en') ? category.labelEn : category.labelRo
  return (
    <p className="age-category-badge" data-age-category={category.id}>
      {t('ageCategory.adaptedFor', { guide: category.guideName, label })}
    </p>
  )
}
