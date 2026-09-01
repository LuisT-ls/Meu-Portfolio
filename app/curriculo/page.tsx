import type { Metadata } from 'next'
import { BackToTop } from '@/components/back-to-top'
import { CurriculoViewer } from '@/components/curriculo-viewer'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'

export const metadata: Metadata = {
  title: 'Currículos | Luís Teixeira',
  description: 'Escolha a versão do currículo de Luís Teixeira para desenvolvimento ou suporte técnico.',
  alternates: {
    canonical: 'https://luistls.vercel.app/curriculo',
  },
  openGraph: {
    title: 'Currículos | Luís Teixeira',
    description: 'Versões do currículo para desenvolvimento e suporte técnico.',
    url: 'https://luistls.vercel.app/curriculo',
  },
}

export default async function CurriculoPage({
  searchParams,
}: {
  searchParams: Promise<{ versao?: string | string[] }>
}) {
  const params = await searchParams
  const requestedVariant = Array.isArray(params.versao) ? params.versao[0] : params.versao
  const initialVariant = requestedVariant === 'support' ? 'support' : 'dev'

  return (
    <>
      <Header />
      <main id="main-content" role="main">
        <CurriculoViewer initialVariant={initialVariant} />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
