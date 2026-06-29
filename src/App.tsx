import { useEffect, useRef } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/app/queryClient'
import IntroGate from '@/features/home/IntroGate'

// The designs were authored at 1440px viewport width.
// We scale the iframe so the design fills any screen size exactly.
const DESIGN_WIDTH = 1440

// ── Scaled design frame ──────────────────────────────────────────────────────
function DesignFrame({ file }: { file: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const iframeRef    = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const fit = () => {
      const c = containerRef.current
      const f = iframeRef.current
      if (!c || !f) return
      const scale = c.clientWidth / DESIGN_WIDTH
      f.style.width           = `${DESIGN_WIDTH}px`
      f.style.height          = `${c.clientHeight / scale}px`
      f.style.transform       = `scale(${scale})`
      f.style.transformOrigin = 'top left'
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <div ref={containerRef} style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
      <iframe
        ref={iframeRef}
        title={file}
        src={`/designs/${encodeURIComponent(file)}`}
        style={{ display: 'block', border: 0 }}
      />
    </div>
  )
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        {/* ── Customer store: always show intro first, then /store ── */}
        <Route path="/"        element={<IntroGate />} />
        <Route path="/store/*" element={<DesignFrame file="Annapoorna Store.dc.html" />} />

        {/* ── Super admin ── */}
        <Route path="/admin/*" element={<DesignFrame file="Annapoorna Admin.dc.html" />} />

        {/* ── Reference / design views ── */}
        <Route path="/design"       element={<DesignFrame file="Design System.dc.html" />} />
        <Route path="/mobile"       element={<DesignFrame file="Mobile Screens.dc.html" />} />
        <Route path="/product-card" element={<DesignFrame file="Product Card.dc.html" />} />

        {/* ── Fallback ── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </QueryClientProvider>
  )
}
