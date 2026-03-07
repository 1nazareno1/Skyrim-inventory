'use client'

import Image from 'next/image'
import { InventoryItem } from './inventory-data'

interface RingViewProps {
  item: InventoryItem
  visible: boolean
}

export function RingView({ item, visible }: RingViewProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center h-full transition-opacity duration-400 ${
        visible ? 'animate-fade-in opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      key={item.id}
    >
      {/* Ring image with float animation */}
      <div className="relative flex items-center justify-center w-full max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg aspect-square">
        {/* Glow behind ring */}
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, oklch(0.78 0.12 80) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="animate-float relative z-10 w-full h-full">
          <Image
            src={item.imageUrl}
            alt={`${item.ringName} — artefacto legendario`}
            fill
            className="object-contain drop-shadow-[0_0_40px_oklch(0.78_0.12_80/0.3)]"
            priority
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 500px"
          />
        </div>
      </div>

      {/* Lore text */}
      <div className="mt-6 max-w-lg px-4 text-center">
        <div
          className="relative px-6 py-4"
          style={{
            background: 'oklch(0.06 0.005 240 / 0.7)',
            border: '1px solid var(--skyrim-border)',
          }}
        >
          {/* Corner ornaments */}
          <span className="absolute top-1 left-1 text-[var(--gold-dim)] text-xs opacity-60" aria-hidden="true">◆</span>
          <span className="absolute top-1 right-1 text-[var(--gold-dim)] text-xs opacity-60" aria-hidden="true">◆</span>
          <span className="absolute bottom-1 left-1 text-[var(--gold-dim)] text-xs opacity-60" aria-hidden="true">◆</span>
          <span className="absolute bottom-1 right-1 text-[var(--gold-dim)] text-xs opacity-60" aria-hidden="true">◆</span>

          <p className="font-serif italic text-sm leading-relaxed text-foreground/80 text-pretty">
            {item.lore}
          </p>
        </div>
      </div>
    </div>
  )
}
