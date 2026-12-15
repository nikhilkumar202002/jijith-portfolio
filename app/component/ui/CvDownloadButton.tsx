'use client'

import { Download } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { API_ENDPOINTS } from '@/app/lib/api'
import { useSettings } from '@/app/lib/hooks'

type Props = {
  className?: string
}

/**
 * Downloads the CV through the API, which serves it as an attachment named
 * "Jijith-R-Nair-CV.pdf". Hidden until the settings confirm a CV is uploaded.
 */
const CvDownloadButton = ({ className = '' }: Props) => {
  const { data: settings } = useSettings()

  return (
    <AnimatePresence>
      {settings?.cv_url && (
        <motion.a
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          href={API_ENDPOINTS.cvDownload}
          download
          className={`group inline-flex items-center gap-2 rounded-full border px-7 py-3.5 font-medium transition-colors duration-300 ${className}`}
        >
          Download CV
          <Download size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default CvDownloadButton
