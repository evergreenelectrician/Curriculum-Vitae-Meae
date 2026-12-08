import { motion } from 'framer-motion'
import { cvData } from '../../../data/cvData'
import { EASE_APPLE } from '../../../lib/motion'
import { LogoTile } from '../../ui/LogoTile'

/** Partner logos arranged around a hub, each joined by a hairline — one platform, many integrations. */
export function PartnersVisual() {
  const { partners } = cvData

  return (
    <div aria-hidden className="no-print pointer-events-none relative mb-10 md:mb-4">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {partners.map((brand, i) => (
          <motion.div
            key={brand.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.06, ease: EASE_APPLE }}
          >
            <LogoTile src={brand.logo} alt="" className="h-16 w-full px-4 py-3.5 md:h-20 md:px-5 md:py-4" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
