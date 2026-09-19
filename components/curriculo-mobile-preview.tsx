'use client'

import { Document, Page, pdfjs } from 'react-pdf'
import { useEffect, useRef, useState } from 'react'

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

type MobileCurriculumPreviewProps = {
  pdf: string
  expectedPages: number
  label: string
}

function PreviewStatus({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[22rem] items-center justify-center rounded-xl bg-white px-6 py-12 text-center text-sm text-slate-500 shadow-lg">
      {children}
    </div>
  )
}

export function MobileCurriculumPreview({
  pdf,
  expectedPages,
  label,
}: MobileCurriculumPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [pageWidth, setPageWidth] = useState(0)
  const [pageCount, setPageCount] = useState(expectedPages)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const updateWidth = () => {
      setPageWidth(Math.max(0, Math.floor(element.clientWidth)))
    }

    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  if (hasError) {
    return (
      <PreviewStatus>
        <span>
          Não foi possível renderizar este currículo aqui. Use o botão “Abrir em nova aba” para visualizar o PDF.
        </span>
      </PreviewStatus>
    )
  }

  return (
    <div ref={containerRef} className="space-y-4" aria-label={`Preview mobile do currículo de ${label}`}>
      {pageWidth === 0 ? (
        <PreviewStatus>
          <span className="inline-flex items-center gap-2">
            <i className="fas fa-circle-notch fa-spin text-brand" aria-hidden="true" />
            Preparando o preview…
          </span>
        </PreviewStatus>
      ) : (
        <Document
          key={pdf}
          file={pdf}
          loading={
            <PreviewStatus>
              <span className="inline-flex items-center gap-2">
                <i className="fas fa-circle-notch fa-spin text-brand" aria-hidden="true" />
                Carregando currículo…
              </span>
            </PreviewStatus>
          }
          onLoadSuccess={({ numPages }) => {
            setPageCount(numPages)
          }}
          onLoadError={() => setHasError(true)}
          error={
            <PreviewStatus>
              <span>O preview não conseguiu carregar este documento.</span>
            </PreviewStatus>
          }
        >
          {Array.from({ length: pageCount }, (_, index) => (
            <div key={`${pdf}-${index + 1}`} className="overflow-hidden rounded-xl bg-white shadow-lg">
              <Page
                pageNumber={index + 1}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                loading={
                  <div className="flex min-h-[22rem] items-center justify-center text-sm text-slate-500">
                    Preparando página {index + 1}…
                  </div>
                }
              />
            </div>
          ))}
        </Document>
      )}
    </div>
  )
}
