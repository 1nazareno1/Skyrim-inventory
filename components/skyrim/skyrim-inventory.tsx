/**
 * =========================================================================
 * SKYRIM INVENTORY - Componente principal del inventario estilo Skyrim
 * =========================================================================
 * 
 * Este es el componente raiz que renderiza la interfaz completa del 
 * inventario con estetica SkyUI/Skyrim. Incluye:
 * 
 * - Header con pestanias (tabs) de navegacion
 * - Vista de Misiones con lista izquierda y detalle derecho
 * - Vista de Armadura con grilla de anillos y panel de detalle
 * - Footer con atajos de teclado estilo gamepad
 * - Fondo con imagen difuminada de paisaje de Skyrim
 * 
 * Estados:
 * - activeTab: Pestania actualmente seleccionada
 * - activeId: ID del item seleccionado
 * - displayId: ID del item mostrado (para transiciones)
 * - visible: Control de visibilidad para animaciones fade
 * =========================================================================
 */

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { inventoryData, completedQuestsData } from '@/components/skyrim/inventory-data'
import { QuestList } from '@/components/skyrim/quest-list'
import { RingView } from '@/components/skyrim/ring-view'
import { ArmorView } from '@/components/skyrim/armor-view'

// ---------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------
type Tab = 'Armas' | 'Armadura' | 'Pociones' | 'Miscelaneo' | 'Misiones'

// ---------------------------------------------------------------------
// Componente principal
// ---------------------------------------------------------------------
export function SkyrimInventory() {
  // Combinar todos los items (activos + completados) para busquedas
  const allItems = [...inventoryData, ...completedQuestsData]
  
  // Estados del componente
  const [activeTab, setActiveTab] = useState<Tab>('Misiones')
  const [activeId, setActiveId] = useState(inventoryData[0].id)
  const [displayId, setDisplayId] = useState(inventoryData[0].id)
  const [visible, setVisible] = useState(true)

  // Obtener items activo y mostrado
  const displayItem = allItems.find((i) => i.id === displayId)!

  /**
   * Maneja la seleccion de un item con transicion fade
   * @param id - ID del item a seleccionar
   */
  function handleSelect(id: string) {
    if (id === activeId) return
    // Iniciar fade out
    setVisible(false)
    // Despues de la transicion, actualizar y mostrar
    setTimeout(() => {
      setActiveId(id)
      setDisplayId(id)
      setVisible(true)
    }, 300)
  }

  return (
    <main
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ fontFamily: 'var(--font-sans)' }}
    >
      {/* ================================================================= */}
      {/* CAPA DE FONDO: Imagen de paisaje difuminada                       */}
      {/* ================================================================= */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/bg-skyrim.jpg"
          alt=""
          fill
          className="object-cover opacity-20 blur-sm scale-105"
          priority
          sizes="100vw"
        />
        {/* Vineta radial oscura para efecto cinematografico */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 20%, oklch(0.04 0.005 240 / 0.7) 70%, oklch(0.02 0 0) 100%)',
          }}
        />
      </div>

      {/* ================================================================= */}
      {/* HEADER: Barra superior con tabs de navegacion                     */}
      {/* ================================================================= */}
      <header
        className="relative z-10 flex items-center justify-between px-6 py-2 flex-shrink-0"
        style={{
          background: 'oklch(0.06 0.006 240 / 0.92)',
          borderBottom: '1px solid var(--skyrim-border)',
        }}
      >
        {/* Pestanias de navegacion */}
        <div className="flex items-center gap-4">
          {(['Armas', 'Armadura', 'Pociones', 'Miscelaneo', 'Misiones'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] font-sans font-600 tracking-[0.25em] uppercase px-3 py-1 transition-colors ${
                tab === activeTab
                  ? 'text-[var(--gold)] border-b-2 border-[var(--gold)]'
                  : 'text-muted-foreground/50 hover:text-muted-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Indicadores de peso y monedas */}
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-sans tracking-widest text-muted-foreground/40 uppercase">
            Peso: 287/300
          </span>
          <span className="text-muted-foreground/30 text-xs" aria-hidden="true">◆</span>
          <span className="text-[9px] font-sans tracking-widest text-[var(--gold)] uppercase">
            1,240
          </span>
          <span className="text-[9px] font-sans tracking-widest text-muted-foreground/40 uppercase">Monedas</span>
        </div>
      </header>

      {/* ================================================================= */}
      {/* CUERPO PRINCIPAL: Contenido segun tab activo                      */}
      {/* ================================================================= */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        {activeTab === 'Armadura' ? (
          /* ------------------------------------------------------------- */
          /* Vista de Armadura: Grilla de anillos + panel de detalle       */
          /* ------------------------------------------------------------- */
          <ArmorView items={allItems} />
        ) : activeTab === 'Misiones' ? (
          /* ------------------------------------------------------------- */
          /* Vista de Misiones: Lista lateral + anillo con lore            */
          /* ------------------------------------------------------------- */
          <>
            {/* Columna izquierda (30%): Lista de misiones */}
            <aside
              className="w-[30%] flex-shrink-0 flex flex-col overflow-hidden"
              style={{
                background: 'oklch(0.07 0.007 235 / 0.88)',
                borderRight: '1px solid var(--skyrim-border)',
              }}
              aria-label="Lista de misiones"
            >
              <QuestList
                activeItems={inventoryData}
                completedItems={completedQuestsData}
                activeId={activeId}
                onSelect={handleSelect}
              />
            </aside>

            {/* Columna derecha (70%): Vista del anillo seleccionado */}
            <section
              className="flex-1 relative flex items-center justify-center overflow-hidden"
              style={{ background: 'oklch(0.055 0.005 235 / 0.6)' }}
              aria-label="Vista del objeto"
            >
              {/* Brillo sutil central */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.95 0.01 240 / 0.02) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />
              {/* Componente de visualizacion del anillo */}
              <div className="w-full h-full flex items-center justify-center">
                <RingView item={displayItem} visible={visible} />
              </div>
            </section>
          </>
        ) : (
          /* ------------------------------------------------------------- */
          /* Estado vacio para otros tabs (Armas, Pociones, Miscelaneo)    */
          /* ------------------------------------------------------------- */
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div
              className="w-16 h-16 rotate-45 opacity-10"
              style={{ border: '2px solid var(--gold)' }}
              aria-hidden="true"
            />
            <p className="text-[11px] font-sans tracking-[0.3em] uppercase text-muted-foreground/30 text-center">
              {activeTab} — Sin objetos
            </p>
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* FOOTER: Barra inferior con atajos de gamepad                      */}
      {/* ================================================================= */}
      <footer
        className="relative z-10 flex items-center justify-center gap-8 px-6 py-1.5 flex-shrink-0"
        style={{
          background: 'oklch(0.06 0.006 240 / 0.92)',
          borderTop: '1px solid var(--skyrim-border)',
        }}
      >
        {/* Botones de accion con teclas */}
        {[
          { key: 'A', label: 'Tomar' },
          { key: 'X', label: 'Equipar' },
          { key: 'Y', label: 'Soltar' },
          { key: 'B', label: 'Cerrar' },
        ].map(({ key, label }) => (
          <div key={key} className="flex items-center gap-1.5">
            <span
              className="text-[9px] font-sans font-600 tracking-wider px-1.5 py-0.5 text-[var(--gold)]"
              style={{ border: '1px solid var(--gold-dim)', borderRadius: '2px' }}
            >
              {key}
            </span>
            <span className="text-[9px] font-sans tracking-widest uppercase text-muted-foreground/50">
              {label}
            </span>
          </div>
        ))}
      </footer>
    </main>
  )
}
