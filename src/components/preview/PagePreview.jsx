import { DEFAULT_SECTION_ORDER } from '../../data/themes'
import { ContactSectionPreview } from './ContactSectionPreview'
import { FeaturesSectionPreview } from './FeaturesSectionPreview'
import { GallerySectionPreview } from './GallerySectionPreview'
import { HeroSectionPreview } from './HeroSectionPreview'
import { PreviewShell } from './PreviewShell'

const SECTION_SET = new Set(['hero', 'features', 'gallery', 'contact'])

/**
 * @param {object} props
 * @param {object} props.page
 * @param {string} [props.themeKey]
 * @param {(data: {name: string, email: string, message: string}) => Promise<void>} [props.onContactSubmit]
 * @param {boolean} [props.contactDisabled]
 * @param {string} [props.contactDisabledMessage]
 */
export function PagePreview({
  page,
  themeKey,
  onContactSubmit,
  contactDisabled = false,
  contactDisabledMessage,
}) {
  const key = themeKey || page?.themeKey || 'minimal'
  const order = Array.isArray(page?.sectionOrder)
    ? page.sectionOrder.filter((s) => SECTION_SET.has(s))
    : DEFAULT_SECTION_ORDER

  const normalizedOrder =
    order.length > 0 ? order : DEFAULT_SECTION_ORDER

  return (
    <PreviewShell themeKey={key} data-preview-root>
      {normalizedOrder.map((section) => {
        switch (section) {
          case 'hero':
            return <HeroSectionPreview key={section} hero={page?.hero} />
          case 'features':
            return (
              <FeaturesSectionPreview key={section} features={page?.features} />
            )
          case 'gallery':
            return <GallerySectionPreview key={section} gallery={page?.gallery} />
          case 'contact':
            return (
              <ContactSectionPreview
                key={section}
                contact={page?.contact}
                disabled={contactDisabled}
                disabledMessage={contactDisabledMessage}
                onSubmit={onContactSubmit}
              />
            )
          default:
            return null
        }
      })}
    </PreviewShell>
  )
}
