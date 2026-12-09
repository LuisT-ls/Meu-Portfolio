'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Respeita "reduzir movimento" do sistema em todas as animações do Framer Motion:
 * com a preferência ativa, deslocamentos e escalas são desligados, mas as
 * transições de opacidade continuam — menos movimento, não nenhum feedback.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
