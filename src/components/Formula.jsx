import { useMemo } from 'react'
import katex from 'katex'
import { cn } from '../lib/utils'

export default function Formula({ tex, display = false, className }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        throwOnError: false,
        displayMode: display,
        strict: false,
        output: 'html',
      })
    } catch {
      return tex
    }
  }, [tex, display])

  const Wrapper = display ? 'div' : 'span'
  return (
    <Wrapper
      className={cn(display ? 'overflow-x-auto' : 'katex-inline', className)}
      // Konten rumus berasal dari data internal guru, bukan input pengguna tak tepercaya.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
