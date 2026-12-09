'use client'

import { useState, useEffect } from 'react'

interface UseActiveSectionOptions {
  /** Fração da altura da viewport usada como linha de referência (0–1). */
  offset?: number
}

/**
 * Detecta qual seção está sob a linha de referência da viewport.
 *
 * Busca os elementos a cada medição em vez de observá-los uma única vez:
 * as seções abaixo da dobra são carregadas com next/dynamic e ainda não
 * existem no DOM quando o Header monta.
 */
export function useActiveSection(
  sectionIds: string[],
  { offset = 0.4 }: UseActiveSectionOptions = {}
): string {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      const line = window.innerHeight * offset
      let current = ''

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }

      setActiveSection(current)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [sectionIds, offset])

  return activeSection
}
