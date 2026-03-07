/**
 * =========================================================================
 * RING VIEW - Vista del anillo seleccionado
 * =========================================================================
 * 
 * Componente que muestra la imagen del anillo con animacion flotante
 * y el texto de lore (descripcion) en un panel con estilo de pergamino.
 * 
 * Responsivo: Reduce tamano de imagen y padding en mobile
 * 
 * Props:
 * - item: Objeto InventoryItem con los datos del anillo
 * - visible: Controla la visibilidad con transicion fade
 * =========================================================================
 */

'use client'

import Image from 'next/image'
import { InventoryItem } from './inventory-data'

// ---------------------------------------------------------------------
// Tipos de propiedades del componente
// ---------------------------------------------------------------------
interface RingViewProps {
  item: InventoryItem
  visible: boolean
}

// ---------------------------------------------------------------------
// Componente principal
// ---------------------------------------------------------------------
export function RingView({ item, visible }: RingViewProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center h-full w-full transition-opacity duration-400 ${
        visible ? 'animate-fade-in opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      key={item.id}
    >
      {/* ----------------------------------------------------------------- */}
      {/* SECCION: Imagen del anillo con animacion flotante                 */}
      {/* ----------------------------------------------------------------- */}
      <div className="relative flex items-center justify-center w-full max-w-[200px] sm:max-w-xs md:max-w-sm lg:max-w-md aspect-square">
        {/* Brillo difuso detras del anillo */}
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-15"
          style={{
            background: 'radial-gradient(circle, oklch(0.95 0.01 240) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        {/* Contenedor con animacion float definida en globals.css */}
        <div className="animate-float relative z-10 w-full h-full">
          <Image
            src={item.imageUrl}
            alt={`${item.ringName} — artefacto legendario`}
            fill
            className="object-contain drop-shadow-[0_0_40px_oklch(0.95_0.01_240/0.25)]"
            priority
            sizes="(max-width: 640px) 200px, (max-width: 768px) 280px, (max-width: 1200px) 40vw, 500px"
          />
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* SECCION: Texto de lore en panel estilo pergamino                  */}
      {/* ----------------------------------------------------------------- */}
      <div className="mt-4 md:mt-6 max-w-md px-2 md:px-4 text-center w-full">
        <div
          className="relative px-4 py-3 md:px-6 md:py-4"
          style={{
            background: 'oklch(0.06 0.005 240 / 0.7)',
            border: '1px solid var(--skyrim-border)',
          }}
        >
          {/* Ornamentos de esquina (diamantes decorativos) */}
          <span className="absolute top-1 left-1 text-[var(--gold-dim)] text-[10px] md:text-xs opacity-60" aria-hidden="true">◆</span>
          <span className="absolute top-1 right-1 text-[var(--gold-dim)] text-[10px] md:text-xs opacity-60" aria-hidden="true">◆</span>
          <span className="absolute bottom-1 left-1 text-[var(--gold-dim)] text-[10px] md:text-xs opacity-60" aria-hidden="true">◆</span>
          <span className="absolute bottom-1 right-1 text-[var(--gold-dim)] text-[10px] md:text-xs opacity-60" aria-hidden="true">◆</span>

          {/* Texto descriptivo del objeto */}
          <p className="font-serif italic text-[13px] md:text-sm leading-relaxed text-foreground/80 text-pretty">
            {item.lore}
          </p>
        </div>
      </div>
    </div>
  )
}
