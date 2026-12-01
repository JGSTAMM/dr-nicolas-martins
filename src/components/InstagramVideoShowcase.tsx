'use client'

import React, { useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, ExternalLink, Film } from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import { SITE_METADATA } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

interface InstagramVideoShowcaseProps {
  hasLocalVideo?: boolean
}

export default function InstagramVideoShowcase({
  hasLocalVideo = false,
}: InstagramVideoShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      void el.play()
      setIsPlaying(true)
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setIsMuted(el.muted)
  }

  return (
    <TiltCard3D
      maxTilt={4}
      scale={1.01}
      className="w-full max-w-[360px] mx-auto rounded-[2rem]"
    >
      <div className="relative rounded-[2rem] p-2.5 bg-gradient-to-b from-ouro/40 via-obsidian-800 to-ouro-deep/40 shadow-gold-ring">
        <div className="relative rounded-[1.5rem] overflow-hidden bg-obsidian-950 border border-ouro/25">
          {/* Top Luxury Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-obsidian-900/95 border-b border-ouro/20">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ouro animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-ouro-light">
                {SITE_METADATA.instagramHandle}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-marfim-200 uppercase tracking-wider">
              <Film className="w-3 h-3 text-ouro" /> Reel Oficial
            </span>
          </div>

          {/* 9:16 Vertical Stage */}
          <div className="relative w-full aspect-[9/16] bg-obsidian-950">
            {hasLocalVideo ? (
              <>
                <video
                  ref={videoRef}
                  src="/videos/dr-nicolas-reel.mp4"
                  poster="/images/dr-nicolas-reel-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                >
                  Seu navegador não suporta reprodução de vídeo HTML5.
                </video>

                {/* Accessible Floating Controls */}
                <div className="absolute bottom-3 inset-x-3 z-20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian-950/80 hover:bg-obsidian-900 text-marfim-50 border border-ouro/40 backdrop-blur-md text-xs font-semibold transition-colors"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-ouro" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-ouro" />
                        <span>Reproduzir</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Ativar áudio' : 'Silenciar áudio'}
                    className="w-9 h-9 rounded-full bg-obsidian-950/80 hover:bg-obsidian-900 text-ouro-light border border-ouro/40 backdrop-blur-md flex items-center justify-center transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </>
            ) : (
              <iframe
                src={SITE_METADATA.instagramVideoEmbedUrl}
                title="Vídeo do Dr. Nicolas Martins no Instagram"
                className="w-full h-full border-0 bg-obsidian-950"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>

          {/* Bottom Direct Link */}
          <a
            href={SITE_METADATA.instagramVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-4 py-3 bg-obsidian-900/95 hover:bg-obsidian-800 border-t border-ouro/20 text-xs font-semibold text-marfim-100 transition-colors"
          >
            <span className="flex items-center gap-2">
              <InstagramIcon className="w-4 h-4 text-ouro" />
              <span>Assistir no Instagram</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-ouro-light" />
          </a>
        </div>
      </div>
    </TiltCard3D>
  )
}
