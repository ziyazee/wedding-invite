/* Text-studio ids for a catalogue render. Experimental pages have no provider,
   so the same section markup stays plain text there. */

import { createContext, use } from 'react'
import type { ReactNode } from 'react'
import type { TextLayout } from './textLayout'

interface CatalogTextValue {
  templateId: number
  layout?: TextLayout
}

const CatalogTextContext = createContext<CatalogTextValue | null>(null)

export function CatalogTextProvider({ templateId, layout, children }: { templateId: number; layout?: TextLayout; children: ReactNode }) {
  return <CatalogTextContext value={{ templateId, layout }}>{children}</CatalogTextContext>
}

export function useCatalogSection(name: string): string | undefined {
  const catalog = use(CatalogTextContext)
  if (!catalog) return undefined
  return `t${catalog.templateId}.${name}`
}

export function CatalogText({ field, label, children }: { field: string; label: string; children: string }) {
  const catalog = use(CatalogTextContext)
  if (!catalog) return children
  const id = `t${catalog.templateId}.${field}`
  const text = catalog.layout?.elements[id]?.content ?? children
  return <span data-invite-text={id} data-invite-label={label}>{text}</span>
}
