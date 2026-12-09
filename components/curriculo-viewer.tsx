'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const MobileCurriculumPreview = dynamic(
  () => import('@/components/curriculo-mobile-preview').then((module) => module.MobileCurriculumPreview),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[22rem] items-center justify-center rounded-xl bg-white px-6 py-12 text-center text-sm text-slate-500 shadow-lg">
        <span className="inline-flex items-center gap-2">
          <i className="fas fa-circle-notch fa-spin text-brand" aria-hidden="true" />
          Preparando o preview…
        </span>
      </div>
    ),
  },
)

const curriculumVersions = {
  dev: {
    label: 'Desenvolvimento',
    shortLabel: 'DEV',
    icon: 'fa-code',
    pdf: '/Data/Curriculo-Luis-Teixeira-Dev.pdf?v=4d84cdef',
    downloadName: 'Curriculo-Luis-Teixeira-Dev.pdf',
    role: 'Analista e Desenvolvedor Full Stack',
    description:
      'Produto próprio, engenharia full-stack e experiência em aplicações web modernas, SaaS e produtos digitais.',
    focus: 'Produto digital e engenharia',
    pages: 2,
  },
  support: {
    label: 'Suporte e infraestrutura',
    shortLabel: 'SUPORTE',
    icon: 'fa-server',
    pdf: '/Data/Curriculo-Luis-Teixeira-TI.pdf?v=bce31c47',
    downloadName: 'Curriculo-Luis-Teixeira-Suporte.pdf',
    role: 'Suporte técnico e infraestrutura',
    description:
      'Suporte N1/N2, redes, servidores, segurança eletrônica e desenvolvimento web em uma trajetória multidisciplinar.',
    focus: 'Suporte técnico e operações',
    pages: 1,
  },
} as const

type CurriculumVariant = keyof typeof curriculumVersions

type ShareState = 'idle' | 'copied' | 'error'

export function CurriculoViewer({ initialVariant = 'dev' }: { initialVariant?: CurriculumVariant }) {
  const reduceMotion = useReducedMotion() ?? false
  const [selectedVariant, setSelectedVariant] = useState<CurriculumVariant>(initialVariant)
  const [shareState, setShareState] = useState<ShareState>('idle')
  const [isMobilePreview, setIsMobilePreview] = useState(false)
  const selectedCurriculum = curriculumVersions[selectedVariant]

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1023px)')
    const updatePreviewMode = () => setIsMobilePreview(mediaQuery.matches)

    updatePreviewMode()
    mediaQuery.addEventListener('change', updatePreviewMode)

    return () => mediaQuery.removeEventListener('change', updatePreviewMode)
  }, [])

  const handleVariantChange = (variant: CurriculumVariant) => {
    setSelectedVariant(variant)
    const url = new URL(window.location.href)
    url.searchParams.set('versao', variant)
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }

  const handleShare = async () => {
    const shareData = {
      title: `${selectedCurriculum.label} | Currículo de Luís Teixeira`,
      text: `Conheça a versão de ${selectedCurriculum.label.toLowerCase()} do currículo de Luís Teixeira.`,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }

      await navigator.clipboard.writeText(window.location.href)
      setShareState('copied')
      window.setTimeout(() => setShareState('idle'), 2200)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setShareState('error')
      window.setTimeout(() => setShareState('idle'), 2600)
    }
  }

  return (
    <section
      aria-labelledby="curriculo-title"
      className="relative isolate overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--line) / 0.3) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--line) / 0.3) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-12rem] top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container mx-auto w-full max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.55fr)] lg:gap-16">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-content-muted transition-colors hover:text-brand"
            >
              <i className="fas fa-arrow-left text-[0.65rem]" aria-hidden="true" />
              Voltar ao portfólio
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold uppercase tracking-[0.18em] text-content-muted">
              <span className="inline-flex items-center gap-2 text-ok">
                <span className="h-2 w-2 rounded-full bg-ok shadow-[0_0_0_4px_hsl(var(--ok)/0.12)]" aria-hidden="true" />
                Currículo atualizado
              </span>
              <span aria-hidden="true">/</span>
              <span>Luís Teixeira</span>
            </div>

            <h1
              id="curriculo-title"
              className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] tracking-display text-content sm:text-5xl lg:text-6xl"
            >
              Uma visão clara da minha trajetória e do que posso construir.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-content-secondary sm:text-lg">
              Veja o currículo completo antes de baixar. Experiência, formação,
              projetos e as tecnologias que sustentam meu trabalho em produtos digitais.
            </p>

            <div className="mt-8 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-content-muted">
                Escolha a versão do currículo
              </p>
              <div
                className="mt-3 grid gap-2 rounded-[1.25rem] border border-line bg-surface/60 p-1.5 sm:grid-cols-2"
                role="tablist"
                aria-label="Versão do currículo"
              >
                {(Object.entries(curriculumVersions) as [CurriculumVariant, (typeof curriculumVersions)[CurriculumVariant]][]).map(
                  ([variant, curriculum]) => {
                    const isSelected = selectedVariant === variant

                    return (
                      <button
                        key={variant}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="curriculum-preview"
                        onClick={() => handleVariantChange(variant)}
                        className={`flex min-h-16 items-center gap-3 rounded-[1rem] px-4 py-3 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                          isSelected
                            ? 'bg-brand text-content-on-brand shadow-md shadow-brand/20'
                            : 'text-content-secondary hover:bg-surface-raised hover:text-content'
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            isSelected ? 'bg-white/15' : 'bg-brand/10 text-brand'
                          }`}
                        >
                          <i className={`fas ${curriculum.icon} text-xs`} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold">{curriculum.label}</span>
                          <span
                            className={`mt-0.5 block text-xs ${
                              isSelected ? 'text-content-on-brand/75' : 'text-content-muted'
                            }`}
                          >
                            {curriculum.focus}
                          </span>
                        </span>
                        {isSelected && (
                          <i className="fas fa-check ml-auto text-xs" aria-hidden="true" />
                        )}
                      </button>
                    )
                  },
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={selectedCurriculum.pdf}
                download={selectedCurriculum.downloadName}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-transparent bg-brand px-5 py-3 text-sm font-semibold text-content-on-brand shadow-sm transition duration-200 hover:bg-brand-hover hover:shadow-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:scale-[0.97]"
              >
                <i className="fas fa-download text-xs" aria-hidden="true" />
                Baixar {selectedCurriculum.shortLabel}
              </a>
              <a
                href={`${selectedCurriculum.pdf}#view=FitH`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-content transition duration-200 hover:border-line-strong hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:scale-[0.97]"
              >
                <i className="fas fa-up-right-from-square text-xs" aria-hidden="true" />
                Abrir em nova aba
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-content-secondary transition-colors hover:bg-surface hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                aria-live="polite"
              >
                <i className="fas fa-link text-xs" aria-hidden="true" />
                {shareState === 'copied'
                  ? 'Link copiado'
                  : shareState === 'error'
                    ? 'Tente novamente'
                    : 'Compartilhar'}
              </button>
            </div>
          </motion.div>

          <motion.aside
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08, ease: 'easeOut' }}
            className="rounded-[1.5rem] border border-line bg-surface/75 p-5 shadow-lg backdrop-blur-xl sm:p-6"
            aria-label="Resumo do currículo"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-content-muted">
                Documento oficial
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-ok">
                <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
                Disponível
              </span>
            </div>
            <div className="mt-5">
              <p className="text-2xl font-bold tracking-tight text-content">
                {selectedCurriculum.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-content-secondary">
                {selectedCurriculum.description}
              </p>
            </div>
            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-4">
              <div>
                <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-content-muted">Formato</dt>
                <dd className="mt-1 text-sm font-semibold text-content">A4</dd>
              </div>
              <div>
                <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-content-muted">Páginas</dt>
                <dd className="mt-1 text-sm font-semibold text-content">
                  {String(selectedCurriculum.pages).padStart(2, '0')}
                </dd>
              </div>
              <div>
                <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-content-muted">Idioma</dt>
                <dd className="mt-1 text-sm font-semibold text-content">PT-BR</dd>
              </div>
            </dl>
          </motion.aside>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-10">
          <section
            id="curriculum-preview"
            aria-labelledby="preview-title"
            className="overflow-hidden rounded-[1.75rem] border border-line bg-surface/75 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <i className="fas fa-file-pdf" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="preview-title" className="text-sm font-semibold text-content">
                    Preview · {selectedCurriculum.label}
                  </h2>
                  <p className="text-xs text-content-muted">Leia no seu ritmo antes de salvar</p>
                </div>
              </div>
              <span className="rounded-full border border-line bg-surface-inset px-3 py-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-content-muted">
                PDF · {String(selectedCurriculum.pages).padStart(2, '0')} {selectedCurriculum.pages === 1 ? 'página' : 'páginas'}
              </span>
            </div>

            <div className="bg-surface-inset p-2 sm:p-4 lg:p-5">
              {isMobilePreview ? (
                <MobileCurriculumPreview
                  key={selectedVariant}
                  pdf={selectedCurriculum.pdf}
                  expectedPages={selectedCurriculum.pages}
                  label={selectedCurriculum.label}
                />
              ) : (
                <iframe
                  key={selectedVariant}
                  src={`${selectedCurriculum.pdf}#view=FitH`}
                  title={`Preview do currículo de Luís Teixeira · ${selectedCurriculum.label}`}
                  loading="lazy"
                  className="h-[70svh] min-h-[520px] w-full rounded-xl bg-white shadow-lg sm:min-h-[680px] lg:h-[calc(100svh-12rem)] lg:min-h-[720px]"
                />
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-line px-5 py-4 text-sm text-content-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="flex items-start gap-2">
                <i className="fas fa-circle-info mt-0.5 text-brand" aria-hidden="true" />
                Se o preview não carregar, abra o PDF em uma nova aba.
              </p>
              <a
                href={`${selectedCurriculum.pdf}#view=FitH`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                Abrir PDF
                <i className="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
              </a>
            </div>
          </section>

          <aside className="space-y-4 lg:sticky lg:top-24" aria-label="Destaques do currículo">
            <div className="rounded-[1.5rem] border border-line bg-surface/65 p-5 shadow-md sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Leitura rápida</p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-content">O que você encontra aqui</h2>
              <ul className="mt-5 divide-y divide-line">
                {[
                  ['01', 'Foco', selectedCurriculum.focus],
                  ['02', 'Experiência', selectedVariant === 'dev' ? 'Produto próprio e desenvolvimento full-stack.' : 'Suporte técnico, servidores, redes e operações.'],
                  ['03', 'Formato', `PDF A4 com ${selectedCurriculum.pages} ${selectedCurriculum.pages === 1 ? 'página' : 'páginas'}, pronto para compartilhar.`],
                ].map(([number, title, description]) => (
                  <li key={number} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                    <span className="font-mono text-xs font-semibold text-brand">{number}</span>
                    <div>
                      <p className="text-sm font-semibold text-content">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-content-secondary">{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-brand/20 bg-brand-subtle p-5 sm:p-6">
              <p className="text-sm font-semibold text-content">Viu algo que combina com seu projeto?</p>
              <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                Podemos conversar sobre contexto, prazo e o próximo passo.
              </p>
              <Link
                href="/#contato"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                Entrar em contato
                <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
