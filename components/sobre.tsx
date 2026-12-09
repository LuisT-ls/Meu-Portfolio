'use client'

import { motion } from 'framer-motion'
import { revealItem, staggerContainer } from '@/lib/animations'
import { StatsCounter } from './stats-counter'
import { SectionHeading } from '@/components/ui/section-heading'

export function Sobre() {
  return (
    <section
      id="sobre"
      className="relative bg-transparent px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="container mx-auto">
        <SectionHeading title="Sobre Mim" />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 items-start gap-8 xl:grid-cols-2 xl:gap-16"
        >
          <motion.div variants={revealItem} className="space-y-8">
            <div className="space-y-6 text-lg leading-relaxed text-content-secondary">
              <p>
                Sou desenvolvedor full stack júnior na{' '}
                <a
                  href="https://onehealth.tec.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand hover:underline"
                >
                  MindTech
                </a>{' '}
                e cofundador e CTO do{' '}
                <a
                  href="https://historicoacademico.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand hover:underline"
                >
                  Histórico Acadêmico Online (HAO)
                </a>
                , uma plataforma de gestão acadêmica com mais de 2.000 usuários.
                Sou graduado com honras em Ciência, Tecnologia e Inovação pela
                UFBA, onde também atuo como pesquisador PIBIC em cidades
                inteligentes inclusivas.
              </p>
              <p>
                Comecei na tecnologia pelo suporte técnico e pela
                infraestrutura de redes, o que me deu uma base sólida em Linux,
                servidores e resolução de problemas. Hoje construo aplicações
                web e mobile de ponta a ponta, do banco de dados à interface.
              </p>
              <p>
                No HAO, cuido da arquitetura, do modelo de assinaturas e da
                qualidade do produto, com testes automatizados rodando em CI/CD.
                Gosto de transformar ideias em produtos reais, que as pessoas
                usam no dia a dia.
              </p>
            </div>

            <div className="glass-panel rounded-2xl border border-white/10 p-5 shadow-xl sm:p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <i className="fas fa-rocket text-brand" aria-hidden="true"></i>
                Destaques
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: 'fa-graduation-cap', text: 'Graduado com Honras em CTI — UFBA' },
                  { icon: 'fa-laptop-code', text: 'Desenvolvedor Full Stack' },
                  { icon: 'fa-rocket', text: 'Cofundador e CTO do HAO' },
                  { icon: 'fa-users', text: '+2.000 usuários no HAO' },
                  { icon: 'fa-flask', text: 'Pesquisador PIBIC na UFBA' },
                  { icon: 'fa-microchip', text: 'Entusiasta de IA' },
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface transition-colors"
                  >
                    <i className={`fas ${item.icon} text-brand`} aria-hidden="true"></i>
                    <span className="text-sm font-medium">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div variants={revealItem} className="xl:sticky xl:top-32">
            <div className="glass-panel group overflow-hidden rounded-3xl border border-white/10 p-5 shadow-2xl sm:p-8">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-brand/20 transition-colors" />
              <StatsCounter />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
