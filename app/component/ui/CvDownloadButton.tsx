'use client'

import { AnimatePresence, motion } from 'motion/react'
import { API_ENDPOINTS } from '@/app/lib/api'
import { useSettings } from '@/app/lib/hooks'
import { ButtonLink, type ButtonVariant } from './Button'

type Props = {
  variant?: ButtonVariant
  className?: string
}

/**
 * Downloads the CV through the API, which serves it as an attachment named
 * "Jijith-R-Nair-CV.pdf". Hidden until the settings confirm a CV is uploaded.
 */
const CvDownloadButton = ({ variant = 'secondary', className }: Props) => {
  const { data: settings } = useSettings()

  return (
    <AnimatePresence>
      {settings?.cv_url && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          <ButtonLink
            href={API_ENDPOINTS.cvDownload}
            prefetch={false}
            download
            variant={variant}
            icon="download"
            className={className}
          >
            Download CV
          </ButtonLink>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CvDownloadButton
