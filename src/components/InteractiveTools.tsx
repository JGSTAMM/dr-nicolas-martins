'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import confetti from 'canvas-confetti'
import { Check, Sparkles, Award } from 'lucide-react'
import { BEFORE_AFTER_CASES, CHECKLIST_CUIDADOS_SORRISO } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

export function BeforeAfterShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const currentCase = BEFORE_AFTER_CASES[activeIndex]

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Case Selector Tabs */}
      <div
        role="tablist"
        aria-label="Selecionar caso clínico de Antes e Depois"
        className="flex flex-wrap items-center justify-center gap-2 mb-4"
      >
        {BEFORE_AFTER_CASES.map((item, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark text-obsidian-950 shadow-gold-glow'
                  : 'bg-obsidian-800 text-marfim-200 border border-ouro/25 hover:border-ouro/60'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <TiltCard3D
        maxTilt={4}
        scale={1.01}
        className="w-full rounded-3xl overflow-hidden shadow-gold-ring border border-ouro/35"
      >
        <div className="relative w-full aspect-[4/5] sm:aspect-square select-none overflow-hidden bg-obsidian-950">
          <Image
            src={currentCase.image}
            alt={currentCase.alt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 560px"
          />

          {/* Top Gradient & Procedure Badge */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-obsidian-950/80 to-transparent pointer-events-none" />
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-obsidian-950/85 backdrop-blur-md text-marfim-100 border border-ouro/35">
              Antes
            </span>
          </div>
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-ouro-light to-ouro text-obsidian-950 shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Depois
            </span>
          </div>

          {/* Bottom Case Caption */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian-950 via-obsidian-950/85 to-transparent">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-ouro-light">
              {currentCase.procedure}
            </span>
            <h4 className="text-base sm:text-lg font-serif font-bold text-marfim-50 mt-0.5">
              {currentCase.title}
            </h4>
            <p className="text-xs text-marfim-200 mt-1 leading-relaxed">
              {currentCase.summary}
            </p>
          </div>
        </div>
      </TiltCard3D>
    </div>
  )
}

export function SmileCareChecklistInteractive() {
  const [checkedItems, setCheckedItems] = useState<number[]>([1, 2])
  const [isAllCompleted, setIsAllCompleted] = useState(false)

  const toggleItem = (step: number) => {
    const next = checkedItems.includes(step)
      ? checkedItems.filter((s) => s !== step)
      : [...checkedItems, step]
    setCheckedItems(next)

    if (next.length === CHECKLIST_CUIDADOS_SORRISO.length) {
      setIsAllCompleted(true)
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#F5E1A4', '#B58D26', '#FAF8F5'],
      })
    } else {
      setIsAllCompleted(false)
    }
  }

  const progressPercent = Math.round(
    (checkedItems.length / CHECKLIST_CUIDADOS_SORRISO.length) * 100
  )

  return (
    <div className="w-full max-w-2xl mx-auto bg-obsidian-850/90 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-ouro/30 shadow-gold-ring">
      {/* Header with live score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-obsidian-700">
        <div>
          <span className="text-xs font-bold tracking-wider uppercase text-ouro-light flex items-center gap-1.5">
            <Award className="w-4 h-4 text-ouro" /> Protocolo Dr. Nicolas Martins
          </span>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-marfim-50 mt-1">
            Checklist para Longevidade do Sorriso
          </h3>
          <p className="text-xs md:text-sm text-marfim-200 mt-0.5">
            Marque os hábitos que você já pratica para preservar facetas, clareamento e saúde bucal:
          </p>
        </div>

        {/* Circular Progress */}
        <div className="flex items-center gap-3 bg-obsidian-900 px-4 py-2.5 rounded-2xl border border-ouro/30 shrink-0">
          <div className="text-right">
            <span className="block text-[11px] font-semibold text-marfim-300 uppercase tracking-wider">
              Autocuidado
            </span>
            <span className="text-lg font-bold text-ouro-light tabular-nums">
              {progressPercent}%
            </span>
          </div>
          <div className="w-12 h-12 relative flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-obsidian-700"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-ouro transition-all duration-500 ease-out"
                strokeDasharray={`${progressPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[10px] font-bold text-marfim-50">
              {checkedItems.length}/5
            </span>
          </div>
        </div>
      </div>

      {/* Semantic Checklist List */}
      <ul className="mt-6 space-y-3.5">
        {CHECKLIST_CUIDADOS_SORRISO.map((item) => {
          const isChecked = checkedItems.includes(item.step)
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => toggleItem(item.step)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-4 ${
                  isChecked
                    ? 'bg-obsidian-800/90 border-ouro/50 shadow-sm'
                    : 'bg-obsidian-900/70 hover:bg-obsidian-800/70 border-obsidian-700'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 ${
                    isChecked
                      ? 'bg-gradient-to-br from-ouro-light to-ouro-dark text-obsidian-950 shadow-sm'
                      : 'border-2 border-obsidian-600 bg-obsidian-950'
                  }`}
                >
                  {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-ouro tabular-nums">
                      Passo {item.step}
                    </span>
                    <h4 className="font-bold text-sm md:text-base text-marfim-50">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs md:text-sm text-marfim-200 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            </li>
          )
        })}
      </ul>

      {isAllCompleted && (
        <div className="mt-6 p-4 rounded-2xl bg-ouro/15 border border-ouro/40 text-ouro-light flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-ouro shrink-0" />
          <p className="text-xs md:text-sm font-semibold">
            Excelente! Sua rotina está 100% alinhada com o protocolo do Dr. Nicolas Martins para manter o brilho e a saúde do seu sorriso!
          </p>
        </div>
      )}
    </div>
  )
}
