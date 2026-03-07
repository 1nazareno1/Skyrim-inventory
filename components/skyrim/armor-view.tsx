/**
 * =========================================================================
 * ARMOR VIEW - Vista de armaduras (anillos)
 * =========================================================================
 * 
 * Componente que muestra una grilla de anillos en la seccion "Armadura"
 * del inventario. Al seleccionar un anillo, muestra sus detalles completos
 * en el panel derecho con imagen flotante, encantamientos y descripcion.
 * 
 * Props:
 * - items: Array de InventoryItem con todos los anillos disponibles
 * =========================================================================
 */

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { InventoryItem } from './inventory-data'

// ---------------------------------------------------------------------
// Tipos de propiedades del componente
// ---------------------------------------------------------------------
interface ArmorViewProps {
  items: InventoryItem[]
}

// ---------------------------------------------------------------------
// Componente principal
// ---------------------------------------------------------------------
export function ArmorView({ items }: ArmorViewProps) {
  // Estado para el anillo seleccionado y visibilidad del detalle
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailVisible, setDetailVisible] = useState(false)

  // Obtener el item seleccionado del array
  const selectedItem = items.find((i) => i.id === selectedId) ?? null

  /**
   * Maneja la seleccion de un anillo con transicion fade
   * @param id - ID del anillo a seleccionar
   */
  function handleSelect(id: string) {
    if (id === selectedId) return
    // Ocultar detalle actual
    setDetailVisible(false)
    // Esperar transicion y mostrar nuevo detalle
    setTimeout(() => {
      setSelectedId(id)
      setDetailVisible(true)
    }, 200)
  }

  return (
    <div className="flex flex-1 overflow-hidden h-full">
      {/* ================================================================= */}
      {/* COLUMNA IZQUIERDA: Grilla de anillos                              */}
      {/* ================================================================= */}
      <div
        className="flex flex-col overflow-y-auto skyrim-scrollbar w-[45%] flex-shrink-0 p-6"
        style={{ borderRight: '1px solid var(--skyrim-border)' }}
      >
        {/* ------------------------------------------------------------- */}
        {/* Encabezado de seccion                                          */}
        {/* ------------------------------------------------------------- */}
        <div className="mb-4 pb-2" style={{ borderBottom: '1px solid var(--skyrim-border)' }}>
          <p className="text-[10px] font-sans font-600 tracking-[0.3em] text-[var(--gold-dim)] uppercase">
            Joyeria — Anillos
          </p>
          <p className="text-[9px] font-sans tracking-widest text-muted-foreground/50 uppercase mt-0.5">
            {items.length} objeto{items.length !== 1 ? 's' : ''} encontrado{items.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* Grilla de items (2 columnas)                                   */}
        {/* ------------------------------------------------------------- */}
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
                      ? 'ring-1 ring-[var(--gold)] shadow-[0_0_16px_oklch(0.9_0.01_240/0.15)]'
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
                  {/* Miniatura del anillo */}
                  <div className="relative w-full aspect-square overflow-hidden bg-black/30">
                    {/* Brillo cuando esta seleccionado */}
                    {isSelected && (
                      <div
                        className="absolute inset-0 z-0"
                        style={{
                          background: 'radial-gradient(circle at center, oklch(0.95 0.01 240 / 0.08) 0%, transparent 70%)',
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

                  {/* Barra con nombre del anillo */}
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
                    {/* Indicador si el item esta completado */}
                    {item.completed && (
                      <p className="text-[8px] font-sans tracking-widest uppercase text-green-500/70 mt-0.5">
                        Obtenido
                      </p>
                    )}
                  </div>

                  {/* Linea indicadora de seleccion */}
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

      {/* ================================================================= */}
      {/* COLUMNA DERECHA: Panel de detalle del anillo seleccionado         */}
      {/* ================================================================= */}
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
            {/* ------------------------------------------------------------- */}
            {/* Imagen grande del anillo con animacion flotante               */}
            {/* ------------------------------------------------------------- */}
            <div className="relative flex items-center justify-center flex-shrink-0 pt-8 pb-4 px-8">
              {/* Brillo de fondo */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.95 0.01 240 / 0.04) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative w-48 h-48 animate-float">
                {/* Halo difuso detras del anillo */}
                <div
                  className="absolute inset-0 rounded-full blur-2xl opacity-20"
                  style={{ background: 'radial-gradient(circle, oklch(0.95 0.01 240) 0%, transparent 70%)' }}
                  aria-hidden="true"
                />
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.ringName}
                  fill
                  className="object-contain drop-shadow-[0_0_30px_oklch(0.95_0.01_240/0.3)] relative z-10"
                  sizes="192px"
                />
              </div>
            </div>

            {/* Linea divisoria con gradiente */}
            <div
              className="mx-6 h-px opacity-50"
              style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }}
              aria-hidden="true"
            />

            {/* ------------------------------------------------------------- */}
            {/* Nombre y tipo del artefacto                                   */}
            {/* ------------------------------------------------------------- */}
            <div className="px-6 pt-4 pb-2">
              <h2 className="gold-shimmer font-sans font-700 text-lg tracking-widest uppercase leading-tight">
                {selectedItem.ringName}
              </h2>
              <p className="text-[10px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-70 mt-0.5">
                Artefacto Legendario — Anillo
              </p>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* Estadisticas: Peso / Valor / Fecha                            */}
            {/* ------------------------------------------------------------- */}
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

            {/* Linea divisoria */}
            <div
              className="mx-6 h-px opacity-30 mb-4"
              style={{ background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }}
              aria-hidden="true"
            />

            {/* ------------------------------------------------------------- */}
            {/* Lista de encantamientos del anillo                            */}
            {/* ------------------------------------------------------------- */}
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

            {/* Linea divisoria */}
            <div
              className="mx-6 h-px opacity-30 mb-4"
              style={{ background: 'linear-gradient(90deg, transparent, var(--gold-dim), transparent)' }}
              aria-hidden="true"
            />

            {/* ------------------------------------------------------------- */}
            {/* Descripcion / Lore del anillo                                 */}
            {/* ------------------------------------------------------------- */}
            <div className="px-6 pb-6">
              <p className="text-[9px] font-sans tracking-[0.3em] uppercase text-[var(--gold-dim)] opacity-70 mb-2">
                Descripcion
              </p>
              <div
                className="relative px-4 py-3"
                style={{
                  background: 'oklch(0.06 0.005 240 / 0.6)',
                  border: '1px solid var(--skyrim-border)',
                }}
              >
                {/* Ornamentos de esquina */}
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
          /* ------------------------------------------------------------- */
          /* Estado vacio: ningun anillo seleccionado                       */
          /* ------------------------------------------------------------- */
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
