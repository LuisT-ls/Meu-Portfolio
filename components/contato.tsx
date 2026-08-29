'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { revealItem, staggerContainer } from '@/lib/animations'
import { useContactForm } from '@/hooks/use-contact-form'
import { IconBadge } from '@/components/ui/icon-badge'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
  budgetOptions,
  projectTypeOptions,
  timelineOptions,
} from '@/lib/validations/contact'

const contactChannels = [
  {
    prefix: 'fas',
    icon: 'fa-envelope',
    title: 'E-mail',
    value: 'luist_ls@outlook.pt',
    href: 'mailto:luist_ls@outlook.pt',
    action: 'Enviar e-mail',
  },
  {
    prefix: 'fab',
    icon: 'fa-whatsapp',
    title: 'WhatsApp',
    value: '+55 71 99332-2305',
    href: 'https://wa.me/5571993322305',
    action: 'Conversar agora',
  },
  {
    prefix: 'fab',
    icon: 'fa-linkedin',
    title: 'LinkedIn',
    value: 'luis-tei',
    href: 'https://www.linkedin.com/in/luis-tei',
    action: 'Ver perfil',
  },
] as const

const contactSteps = [
  { number: '01', text: 'Você envia o contexto.' },
  { number: '02', text: 'Eu leio e respondo com atenção.' },
  { number: '03', text: 'A gente marca o próximo passo.' },
] as const

export function Contato() {
  const {
    formData,
    isSubmitting,
    fieldErrors,
    isBlocked,
    submissionStatus,
    submissionMessage,
    retryAfter,
    handleChange,
    handlePrivacyChange,
    handleBlur,
    handleSubmit,
    startNewMessage,
  } = useContactForm()

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-transparent px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-6xl sm:mb-14"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-content-muted">
            <span className="inline-flex items-center gap-2 text-brand">
              <span className="h-2 w-2 rounded-full bg-ok shadow-[0_0_0_4px_hsl(var(--ok)/0.12)]" />
              Entre em contato
            </span>
            <span aria-hidden="true">/</span>
            <span>Vamos começar uma conversa</span>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end lg:gap-12">
            <h2 className="max-w-3xl text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-content sm:text-5xl lg:text-6xl">
              Vamos conversar sobre o próximo passo.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-content-secondary sm:text-lg">
              Tem um projeto em mente ou apenas quer dizer oi? Escolha o canal que for mais confortável ou conte tudo pelo formulário.
            </p>
          </div>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(16rem,0.75fr)_minmax(0,1.25fr)] lg:gap-10 xl:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-col gap-6 lg:pt-2"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-brand/20 bg-brand/[0.08] p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-brand/20 blur-3xl" />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ok/20 bg-ok/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ok">
                    <span className="h-1.5 w-1.5 rounded-full bg-ok" />
                    Disponível para conversar
                  </span>
                  <span className="text-xs text-content-muted">Resposta em até 1 dia útil</span>
                </div>
                <p className="mt-5 max-w-sm text-lg font-semibold leading-snug text-content">
                  Você traz o contexto. Eu ajudo a transformar a ideia em um produto claro.
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-content-secondary">
                  Um bom ponto de partida pode ser uma mensagem curta, um briefing ou só uma pergunta.
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-content-muted">Prefere falar direto?</p>
                <span className="font-mono text-[0.65rem] text-content-muted">03 canais</span>
              </div>
              <div className="mt-3 space-y-3">
                {contactChannels.map((info) => (
                  <motion.a
                    key={info.title}
                    variants={revealItem}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="glass-panel group flex items-center gap-3 rounded-2xl border border-line p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-brand/40 sm:gap-4 sm:p-4"
                  >
                    <IconBadge
                      icon={`${info.prefix} ${info.icon}`}
                      size="md"
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <span className="font-bold text-content">{info.title}</span>
                        <span className="text-xs font-semibold text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                          {info.action}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-sm text-content-secondary">{info.value}</span>
                    </span>
                    <i className="fas fa-arrow-up-right-from-square shrink-0 text-xs text-content-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              variants={revealItem}
              className="rounded-2xl border border-line bg-surface/40 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-content-muted">Como funciona</p>
                <i className="fas fa-arrow-down text-xs text-brand" aria-hidden="true" />
              </div>
              <div className="mt-3 divide-y divide-line">
                {contactSteps.map((step) => (
                  <div key={step.number} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <span className="font-mono text-[0.65rem] font-bold text-brand">{step.number}</span>
                    <span className="text-sm text-content-secondary">{step.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="min-w-0"
          >
            {submissionStatus !== 'idle' && (
              <div
                className={cn(
                  'mb-6 rounded-2xl border p-5',
                  submissionStatus === 'success'
                    ? 'border-ok/30 bg-ok/10 text-content'
                    : 'border-err/30 bg-err/10 text-content'
                )}
                role={submissionStatus === 'success' ? 'status' : 'alert'}
                aria-live="polite"
              >
                <div className="flex items-start gap-3">
                  <i
                    className={cn(
                      'fas mt-1',
                      submissionStatus === 'success'
                        ? 'fa-check-circle text-ok'
                        : 'fa-triangle-exclamation text-err'
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex-1 space-y-2">
                    <p className="font-semibold">{submissionMessage}</p>
                    {submissionStatus === 'success' ? (
                      <>
                        <p className="text-sm text-content-secondary">
                          Sua mensagem foi recebida. Responderei assim que possível.
                        </p>
                        <button
                          type="button"
                          onClick={startNewMessage}
                          className="text-sm font-bold text-brand hover:underline focus-visible:ring-2 focus-visible:ring-brand/40 rounded"
                        >
                          Enviar outra mensagem
                        </button>
                      </>
                    ) : retryAfter ? (
                      <p className="text-sm text-content-secondary">
                        Aguarde aproximadamente {retryAfter} segundo(s) antes de tentar novamente.
                      </p>
                    ) : (
                      <p className="text-sm text-content-secondary">
                        Seus dados continuam no formulário para que você possa revisar e tentar novamente.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="glass-panel relative space-y-6 overflow-hidden rounded-[1.75rem] border border-line p-5 shadow-2xl sm:p-7 lg:p-8"
              aria-label="Formulário de contato"
              noValidate
            >
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />
              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand">Primeiro passo</p>
                  <h3 className="mt-2 max-w-lg text-xl font-bold leading-tight text-content sm:text-2xl">Conte-me um pouco sobre o que você está construindo.</h3>
                </div>
                <span className="hidden shrink-0 rounded-full border border-line px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-content-muted sm:inline-flex">Leva 2 min</span>
              </div>

              <div className="relative z-10 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                  <label htmlFor="nome" className="text-xs font-bold uppercase tracking-widest text-content-secondary">
                    Nome Completo <span className="text-brand">*</span>
                  </label>
                  <div className="relative group">
                    <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-content-muted group-focus-within:text-brand transition-colors" aria-hidden="true"></i>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      value={formData.nome}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!fieldErrors.nome}
                      aria-describedby={fieldErrors.nome ? 'nome-error' : undefined}
                      className={cn(
                        "w-full rounded-xl border bg-surface-inset py-3.5 pl-12 pr-4 transition-all placeholder:text-content-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                        fieldErrors.nome ? "border-err/50" : "border-line focus:border-brand/50"
                      )}
                      placeholder="Seu nome"
                    />
                  </div>
                  <AnimatePresence>
                    {fieldErrors.nome && (
                      <motion.p
                        id="nome-error"
                        role="alert"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-err font-medium"
                      >
                        {fieldErrors.nome}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  </div>

                  <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-content-secondary">
                    Email <span className="text-brand">*</span>
                  </label>
                  <div className="relative group">
                    <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-content-muted group-focus-within:text-brand transition-colors" aria-hidden="true"></i>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                      className={cn(
                        "w-full rounded-xl border bg-surface-inset py-3.5 pl-12 pr-4 transition-all placeholder:text-content-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                        fieldErrors.email ? "border-err/50" : "border-line focus:border-brand/50"
                      )}
                      placeholder="seu@email.com"
                    />
                  </div>
                  <AnimatePresence>
                    {fieldErrors.email && (
                      <motion.p
                        id="email-error"
                        role="alert"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-err font-medium"
                      >
                        {fieldErrors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="mensagem" className="text-xs font-bold uppercase tracking-widest text-content-secondary">
                    Mensagem <span className="text-brand">*</span>
                  </label>
                  <div className="relative group">
                    <i className="fas fa-comment-alt absolute left-4 top-5 text-content-muted group-focus-within:text-brand transition-colors" aria-hidden="true"></i>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      required
                      value={formData.mensagem}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={4}
                      aria-invalid={!!fieldErrors.mensagem}
                      aria-describedby={fieldErrors.mensagem ? 'mensagem-error' : undefined}
                      className={cn(
                        "w-full resize-none rounded-xl border bg-surface-inset py-3.5 pl-12 pr-4 transition-all placeholder:text-content-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                        fieldErrors.mensagem ? "border-err/50" : "border-line focus:border-brand/50"
                      )}
                      placeholder="Como posso ajudar?"
                    />
                  </div>
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] uppercase font-bold text-content-muted tracking-tighter">
                      {formData.mensagem.length} / 2000
                    </span>
                    {fieldErrors.mensagem && (
                      <span id="mensagem-error" role="alert" className="text-xs text-err font-medium">
                        {fieldErrors.mensagem}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <fieldset className="relative z-10 space-y-3 rounded-2xl border border-line bg-surface/60 p-4 sm:p-5">
                <legend className="px-2 text-sm font-bold uppercase tracking-widest text-content-secondary">
                  Briefing rápido <span className="font-normal normal-case tracking-normal text-content-muted">(opcional)</span>
                </legend>
                <p className="text-xs leading-relaxed text-content-secondary sm:text-sm">
                  Essas respostas ajudam a entender seu contexto antes da nossa primeira conversa.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label htmlFor="tipoProjeto" className="space-y-2">
                    <span className="text-[0.65rem] font-bold uppercase tracking-widest text-content-muted">O que você precisa?</span>
                    <div className="relative">
                      <select
                        id="tipoProjeto"
                        name="tipoProjeto"
                        value={formData.tipoProjeto}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full appearance-none rounded-xl border border-line bg-surface-inset px-3 py-2.5 pr-10 text-sm text-content transition-all focus:border-brand/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                      >
                        {projectTypeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <i className="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-content-muted" aria-hidden="true"></i>
                    </div>
                  </label>

                  <label htmlFor="prazo" className="space-y-2">
                    <span className="text-[0.65rem] font-bold uppercase tracking-widest text-content-muted">Quando pretende começar?</span>
                    <div className="relative">
                      <select
                        id="prazo"
                        name="prazo"
                        value={formData.prazo}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full appearance-none rounded-xl border border-line bg-surface-inset px-3 py-2.5 pr-10 text-sm text-content transition-all focus:border-brand/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                      >
                        {timelineOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <i className="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-content-muted" aria-hidden="true"></i>
                    </div>
                  </label>

                  <label htmlFor="faixaInvestimento" className="space-y-2 sm:col-span-2">
                    <span className="text-[0.65rem] font-bold uppercase tracking-widest text-content-muted">Faixa de investimento</span>
                    <div className="relative">
                      <select
                        id="faixaInvestimento"
                        name="faixaInvestimento"
                        value={formData.faixaInvestimento}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full appearance-none rounded-xl border border-line bg-surface-inset px-3 py-2.5 pr-10 text-sm text-content transition-all focus:border-brand/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                      >
                        {budgetOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <i className="fas fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-content-muted" aria-hidden="true"></i>
                    </div>
                  </label>
                </div>
              </fieldset>

              <div className="relative z-10 flex items-start gap-3 rounded-xl border border-brand/10 bg-brand/5 p-4">
                <input
                  type="checkbox"
                  id="privacy-check"
                  name="acceptedPrivacy"
                  checked={formData.acceptedPrivacy}
                  onChange={handlePrivacyChange}
                  aria-invalid={!!fieldErrors.acceptedPrivacy}
                  aria-describedby={fieldErrors.acceptedPrivacy ? 'privacy-error' : undefined}
                  className="mt-1 accent-brand"
                />
                <label
                  htmlFor="privacy-check"
                  className="text-xs text-content-secondary leading-relaxed"
                >
                  Concordo com a{' '}
                  <Link
                    href="/privacy-policy"
                    className="text-brand font-bold hover:underline focus-visible:ring-2 focus-visible:ring-brand/40 rounded"
                  >
                    Política de Privacidade
                  </Link>{' '}
                  e autorizo o processamento dos meus dados para este contato.
                </label>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />
              </div>
              {fieldErrors.acceptedPrivacy && (
                <p id="privacy-error" role="alert" className="text-xs text-err font-medium">
                  {fieldErrors.acceptedPrivacy}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting || isBlocked}
                aria-busy={isSubmitting}
                className="group relative z-10 flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-brand px-8 py-4 text-lg font-bold text-content-on-brand transition-all hover:shadow-brand disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <div className="pointer-events-none absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
                {isSubmitting ? (
                  <motion.div className="relative z-10" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <i className="fas fa-circle-notch" aria-hidden="true"></i>
                  </motion.div>
                ) : (
                  <>
                    <i className="fas fa-paper-plane relative z-10 text-sm transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true"></i>
                    <span className="relative z-10">Enviar Mensagem</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
