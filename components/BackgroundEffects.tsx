"use client"

export function BackgroundEffects() {
  return (
    <>
      {/* Ambient mesh gradient that covers the whole viewport */}
      <div className="mesh-gradient" aria-hidden="true" />

      {/* Floating organic blobs (hidden on mobile for performance) */}
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />
      <div className="blob blob-3" aria-hidden="true" />
      <div className="blob blob-4" aria-hidden="true" />
    </>
  )
}
