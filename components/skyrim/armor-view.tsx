'use client'

import { useState } from 'react'
import Image from 'next/image'
import { InventoryItem } from './inventory-data'

interface ArmorViewProps {
  items: InventoryItem[]
}

export function ArmorView({ items }: ArmorViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailVisible, setDetailVisible] = useState(false)

  const selectedItem = items.find((i) => i.id === selectedId) ?? null

  function handleSelect(id: string) {
    if (id === selectedId) return
    setDetailVisible(false)
    setTimeout(() => {
      setSelectedId(id)
      setDetailVisible(true)
    }, 200)
  }

  return (
    <div className="flex flex-1 overflow-hidden h-full">
      {/* Left — ring grid */}
      <div
        className="flex flex-col overflow-y-auto skyrim-scrollbar w-[45%] flex-shrink-0 p-6"
        style={{ borderRight: '1px solid var(--skyrim-border)' }}
      >
        {/* Section header */}
        <div className="mb-4 pb-2" style={{ borderBottom: '1px solid var(--skyrim-border)' }}>
          <p className="text-[10px] font-sans font-600 tracking-[0.3em] text-[var(--gold-dim)] uppercase">
            Joyería — Anillos
          </p>
          <p className="text-[9px] font-sans tracking-widest text-muted-foreground/50 uppercase mt-0.5">
            {items.length} objeto{items.length !== 1 ? 's' : ''} encontrado{items.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Grid */}
        <ul className="grid grid-cols-2 gap-3" role="listbox" aria-label="Seleccionar anillo">
          {items.map((item) => {
            const isSelected = item.id === selectedId
            return (
              <li key={item.id} role="option" aria-selected={isSelected}>
                <button
                  onClick={() => handleSelect(item.id)}
                  className={`
                    w-full text-left group relative flex flex-col overflow-hidden transition-all duration-200
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--gold)]
                    ${isSelected
                      ? 'ring-1 ring-[var(--gold)] shadow-[0_0_16px_oklch(0.78_0.12_80/0.2)]'
                      : 'hover:ring-1 hover:ring-[var(--skyrim-border)]'
                    }
                  `}
                  style={{
                    background: isSelected
                      ? 'oklch(0.10 0.01 230 / 0.95)'
                      : 'oklch(0.08 0.008 230 / 0.85)',
                    border: `1px solid ${isSelected ? 'var(--gold-dim)' : 'var(--skyrim-border)'}`,
                  }}
                >
                  {/* Ring thumbnail */}
                  <div className="relative w-full aspect-square overflow-hidden bg-black/30">
                    {/* Glow behind image when selected */}
                    {isSelected && (
                      <div
                        className="absolute inset-0 z-0"
                        style={{
                          background: 'radial-gradient(circle at center, oklch(0.78 0.12 80 / 0.12) 0%, transparent 70%)',
                        }}
                        aria-hidden="true"
                      />
                    )}
                    <Image
                      src={item.imageUrl}
                      alt={item.ringName}
                      fill
                      className={`object-contain p-3 transition-all duration-300 z-10 relative ${
                        isSelected ? 'scale-110' : 'group-hover:scale-105'
                      }`}
                      sizes="200px"
                    />
                  </div>

                  {/* Name bar */}
                  <div
                    className="px-2.5 py-2 w-full"
                    style={{
                      borderTop: `1px solid ${isSelected ? 'var(--skyrim-border)' : 'oklch(0.2 0.01 240 / 0.5)'}`,
                    }}
                  >
                    <p
                      className={`text-[11px] font-sans font-600 tracking-widest uppercase leading-tight truncate ${
                        isSelected ? 'text-[var(--gold)]' : 'text-foreground/80 group-hover:text-foreground'
                      }`}
                    >
                      {item.ringName}
                    </p>
                    <p className="text-[9px] font-sans tracking-wider uppercase text-muted-foreground/60 mt-0.5 truncate">
                      {item.location}
                    </p>
                    {item.completed && (
                      <p className="text-[8px] font-sans tracking-widest uppercase text-green-500/70 mt-0.5">
                        Obtenido
                      </p>
                    )}
                  </div>

                  {/* Selected indicator line */}
                  {isSelected && (
                    <span
                      className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--gold)] shadow-[0_0_6px_var(--gold)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Right — detail panel */}
      <div
        className="flex-1 flex flex-col overflow-y-auto skyrim-scrollbar"
        style={{ background: 'oklch(0.055 0.005 235 / 0.5)' }}
      >
        {selectedItem ? (
          <div
            className={`flex flex-col h-full transition-opacity duration-200 ${
              detailVisible ? 'animate-fade-in opacity-100' : 'opacity-0'
            }`}
          >
            {/* Large ring image */}
            <div className="relative flex items-center justify-center flex-shrink-0 pt-8 pb-4 px-8">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.78 0.12 80 / 0.06) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative w-48 h-48 animate-float">
                <div
                  className="absolute inset-0 rounded-full blur-2xl opacity-25"
                  style={{ background: 'radial-gradient(circle, oklch(0.78 0.12 80) 0%, transparent 70%)' }}
                  aria-hidden="true"
                />
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.ringName}
                  fill
                  className="object-contain drop-shadow-[0_0_30px_oklch(0.78_0.12_80/0.35)] relative z-10"
                  sizes="192px"
                />
              </div>
            </div>

            {/* Divider */}
            <div
              className="mx-6 h-px opacity-50"
              style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }}
              aria-hidden="true"
            />

            {/* Name + type */}
            <div className="px-6 pt-4 pb-2">
              <h2 className="gold-shimmer font-sans font-700 text-lg tracking-widest uppercase leading-tight">
                {selectedItem.ringName}
              </h2>
              <p className="text-[10px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-70 mt-0.5">
                Artefacto Legendario — Anillo
              </p>
            </div>

            {/* Weight / Value */}
            <div className="px-6 pb-4 flex gap-8">
              <div className="flex flex-col">
                <span className="text-[9px] font-sans tracking-widest uppercase text-muted-foreground/50">Peso</span>
                <span className="text-xs font-sans font-600 tracking-wider text-foreground/90">0.1</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-sans tracking-widest uppercase text-muted-foreground/50">Valor</span>
                <span className="text-xs font-sans font-600 tracking-wider text-[var(--gold)]">Incalculable</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-sans tracking-widest uppercase text-muted-foreground/50">Fecha</span>
                <span className="text-xs font-sans font-600 tracking-wider text-foreground/70">{selectedItem.date.replace('Fecha: ', '')}</span>
              </div>
            </div>

            {/* Divider */}
            <div
              className="mx-6 h-px opacity-30 mb-4"
              style={{ background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }}
              aria-hidden="true"
            />

            {/* Enchantments */}
            <div className="px-6 mb-4">
              <p className="text-[9px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-70 mb-2">
                Encantamientos
              </p>
              <div className="flex flex-col gap-2">
                {selectedItem.enchantments.map((ench, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-sm leading-none mt-0.5 flex-shrink-0" aria-hidden="true">
                      {ench.icon}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-sans font-600 tracking-wider uppercase text-foreground/90 leading-none">
                        {ench.label}
                      </span>
                      <span className="text-[10px] font-sans text-muted-foreground/70 leading-none">
                        {ench.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div
              className="mx-6 h-px opacity-30 mb-4"
              style={{ background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }}
              aria-hidden="true"
            />

            {/* Lore */}
            <div className="px-6 pb-6">
              <p className="text-[9px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-70 mb-2">
                Descripción
              </p>
              <div
                className="relative px-4 py-3"
                style={{
                  background: 'oklch(0.06 0.005 240 / 0.6)',
                  border: '1px solid var(--skyrim-border)',
                }}
              >
                <span className="absolute top-1 left-1 text-[var(--gold-dim)] text-xs opacity-50" aria-hidden="true">◆</span>
                <span className="absolute top-1 right-1 text-[var(--gold-dim)] text-xs opacity-50" aria-hidden="true">◆</span>
                <span className="absolute bottom-1 left-1 text-[var(--gold-dim)] text-xs opacity-50" aria-hidden="true">◆</span>
                <span className="absolute bottom-1 right-1 text-[var(--gold-dim)] text-xs opacity-50" aria-hidden="true">◆</span>
                <p className="font-serif italic text-sm leading-relaxed text-foreground/75 text-pretty">
                  {selectedItem.lore}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center h-full gap-4 px-8">
            <div
              className="w-16 h-16 rotate-45 opacity-10"
              style={{ border: '2px solid var(--gold)' }}
              aria-hidden="true"
            />
            <p className="text-[11px] font-sans tracking-[0.3em] uppercase text-muted-foreground/40 text-center text-balance">
              Selecciona un anillo para ver sus detalles
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
