'use client'

import { InventoryItem } from './inventory-data'

interface StatsCardProps {
  item: InventoryItem
  visible: boolean
}

export function StatsCard({ item, visible }: StatsCardProps) {
  return (
    <div
      className={`
        absolute bottom-4 right-4 z-20 w-64
        transition-opacity duration-400
        ${visible ? 'animate-fade-in opacity-100' : 'opacity-0 pointer-events-none'}
      `}
      role="region"
      aria-label="Tarjeta de estadísticas del objeto"
    >
      <div
        className="relative overflow-hidden"
        style={{
          background: 'oklch(0.07 0.008 230 / 0.95)',
          border: '1px solid var(--skyrim-border)',
          boxShadow: '0 0 30px oklch(0.78 0.12 80 / 0.08), inset 0 0 40px oklch(0 0 0 / 0.4)',
        }}
      >
        {/* Gold top accent bar */}
        <div
          className="h-px w-full"
          style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }}
          aria-hidden="true"
        />

        <div className="px-4 pt-3 pb-4">
          {/* Ring name */}
          <h2 className="gold-shimmer font-sans font-700 text-base tracking-widest uppercase leading-tight mb-0.5">
            {item.ringName}
          </h2>

          {/* Type */}
          <p className="text-[10px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-80 mb-3">
            Artefacto Legendario
          </p>

          {/* Divider */}
          <div
            className="h-px mb-3 opacity-40"
            style={{ background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }}
            aria-hidden="true"
          />

          {/* Weight / Value */}
          <div className="flex justify-between mb-3">
            <div className="flex flex-col">
              <span className="text-[9px] font-sans tracking-widest uppercase text-muted-foreground/60">Peso</span>
              <span className="text-xs font-sans font-600 tracking-wider text-foreground/90">0.1</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-sans tracking-widest uppercase text-muted-foreground/60">Valor</span>
              <span className="text-xs font-sans font-600 tracking-wider text-[var(--gold)]">Incalculable</span>
            </div>
          </div>

          {/* Divider */}
          <div
            className="h-px mb-3 opacity-40"
            style={{ background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }}
            aria-hidden="true"
          />

          {/* Enchantments */}
          <div className="flex flex-col gap-2">
            <p className="text-[9px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-70 mb-0.5">
              Encantamientos
            </p>
            {item.enchantments.map((ench, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-sm leading-none mt-0.5 flex-shrink-0" aria-hidden="true">
                  {ench.icon}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-sans font-600 tracking-wider uppercase text-foreground/90 leading-none">
                    {ench.label}
                  </span>
                  <span className="text-[9px] font-sans text-muted-foreground/70 leading-none">
                    {ench.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gold bottom accent bar */}
        <div
          className="h-px w-full"
          style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
