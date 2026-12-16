'use client'

import { useState } from 'react'
import { InventoryItem } from './inventory-data'

interface ArmorViewProps {
  items: InventoryItem[]
}

export function ArmorView({ items }: ArmorViewProps) {
  // Arranca seleccionando el primero (Anillo del Pacto +4)
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!items || items.length === 0) {
    return (
      <div className="p-4 md:p-8 text-center text-muted-foreground/60">
        No hay anillo para mostrar.
      </div>
    )
  }

  const ring = items[selectedIndex] ?? items[0]

  return (
    <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
      {/* Columna izquierda / superior: Selector de anillos */}
      <aside
        className="w-full md:w-[30%] flex-shrink-0 flex flex-col border-b md:border-b-0 md:border-r border-[var(--skyrim-border)]"
        style={{ background: 'oklch(0.07 0.007 235 / 0.88)' }}
        aria-label="Lista de anillos"
      >
        <div className="px-3 md:px-4 py-2 md:py-3 border-b border-[var(--skyrim-border)]">
          <p className="text-[9px] md:text-[10px] font-sans font-600 tracking-[0.25em] text-[var(--gold-dim)] uppercase">
            Anillos ({items.length})
          </p>
        </div>

        <ul className="flex flex-col gap-0.5 p-1 md:p-2 overflow-y-auto skyrim-scrollbar">
          {items.map((item, idx) => {
            const isActive = idx === selectedIndex
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`
                    w-full text-left px-3 py-2 md:py-2.5 transition-all duration-200 group
                    flex items-center gap-2 md:gap-3 relative
                    ${isActive
                      ? 'bg-[var(--gold)]/10 text-[var(--parchment)]'
                      : 'text-foreground/70 hover:bg-white/5 hover:text-foreground'
                    }
                  `}
                >
                  {/* Diamante indicador estilo Skyrim */}
                  <span
                    className={`
                      flex-shrink-0 w-1.5 h-1.5 md:w-2 md:h-2 rotate-45 transition-all duration-200
                      ${isActive
                        ? 'bg-[var(--gold)] shadow-[0_0_8px_var(--gold)]'
                        : 'bg-transparent border border-foreground/20 group-hover:border-foreground/50'
                      }
                    `}
                    aria-hidden="true"
                  />

                  <span className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <span
                      className={`
                        text-xs md:text-sm font-sans font-600 tracking-widest uppercase leading-none truncate
                        ${isActive ? 'text-[var(--gold)]' : ''}
                      `}
                    >
                      {item.ringName}
                    </span>
                    <span className="text-[8px] md:text-[9px] font-sans tracking-wide text-muted-foreground/60">
                      {item.date}
                    </span>
                  </span>

                  {idx === 0 && (
                    <span className="text-[8px] font-sans font-600 tracking-widest uppercase px-1.5 py-0.5 bg-[var(--gold)]/15 text-[var(--gold)] border border-[var(--gold)]/40 flex-shrink-0">
                      Nuevo
                    </span>
                  )}

                  {isActive && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-0.5 bg-[var(--gold)] shadow-[0_0_6px_var(--gold)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>

      {/* Panel derecho / inferior: Detalle del anillo seleccionado */}
      <section
        className="flex flex-col items-center justify-start md:justify-center flex-1 p-4 md:p-8 overflow-y-auto relative"
        style={{ background: 'oklch(0.055 0.005 235 / 0.6)' }}
        aria-label="Detalle del anillo"
      >
        <div className="flex flex-col items-center w-full max-w-lg my-auto">
          {/* Imagen del anillo */}
          <div className="relative w-28 h-28 md:w-40 md:h-40 mb-3 md:mb-4 flex-shrink-0">
            <img
              src={ring.imageUrl}
              alt={ring.ringName}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Nombre del anillo */}
          <h2 className="text-sm md:text-lg font-serif font-bold text-[var(--gold)] mb-2 text-center uppercase tracking-widest px-2">
            {ring.ringName}
          </h2>

          {/* Lore/Descripción */}
          <p className="text-[11px] md:text-sm text-center text-foreground/80 mb-4 italic px-2 leading-relaxed">
            {ring.lore}
          </p>

          {/* Sección de Encantamientos */}
          <div className="w-full">
            <p className="text-[9px] md:text-xs font-sans tracking-widest text-[var(--gold-dim)] uppercase mb-2 text-center">
              Encantamientos
            </p>
            {ring.enchantments.length > 0 ? (
              <ul className="flex flex-wrap gap-1.5 md:gap-2 justify-center px-2">
                {ring.enchantments.map((e, idx) => (
                  <li
                    key={idx}
                    className="flex flex-col items-center gap-0.5 bg-black/30 border border-white/5 rounded px-2 py-1.5 text-[8px] md:text-xs flex-shrink-0 max-w-[145px]"
                  >
                    <span className="text-xs md:text-sm">{e.icon}</span>
                    <span className="font-bold text-center leading-tight">{e.label}</span>
                    <span className="text-muted-foreground/70 text-[7px] md:text-[8px] text-center leading-tight">
                      {e.value}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-[9px] md:text-[10px] text-muted-foreground/60 px-2">
                Agrega encantamientos a gusto en el código.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}