/**
 * =========================================================================
 * SKYRIM INVENTORY - Componente principal del inventario estilo Skyrim
 * =========================================================================
 * 
 * Este es el componente raiz que renderiza la interfaz completa del 
 * inventario con estetica SkyUI/Skyrim. Incluye:
 * 
 * - Header con pestanias (tabs) de navegacion (scroll horizontal en mobile)
 * - Vista de Misiones con lista lateral y detalle (apilado en mobile)
 * - Vista de Armadura con grilla de anillos y panel de detalle
 * - Footer con atajos de teclado estilo gamepad
 * - Fondo con imagen difuminada de paisaje de Skyrim
 * 
 * Responsivo: Adapta el layout para pantallas pequenas (<768px)
 * =========================================================================
 */

'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { inventoryData, completedQuestsData, ringsData } from '@/components/skyrim/inventory-data'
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
  // Estado para mostrar/ocultar lista en mobile
  const [showMobileList, setShowMobileList] = useState(true)

  // Abrir directo en Armadura si viene desde el QR (?tab=armadura)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tabParam = params.get('tab')?.toLowerCase()
    if (tabParam === 'armadura') {
      setActiveTab('Armadura')
      setShowMobileList(true)
    }
  }, [])

  // Obtener item mostrado actualmente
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
      // En mobile, mostrar el detalle al seleccionar
      setShowMobileList(false)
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
        className="relative z-10 flex items-center justify-between px-3 md:px-6 py-2 flex-shrink-0 gap-2"
        style={{
          background: 'oklch(0.06 0.006 240 / 0.92)',
          borderBottom: '1px solid var(--skyrim-border)',
        }}
      >
        {/* Pestanias de navegacion - scroll horizontal en mobile */}
        <div className="flex items-center gap-2 md:gap-4 overflow-x-auto scrollbar-hide flex-1 min-w-0">
          {(['Armas', 'Armadura', 'Pociones', 'Miscelaneo', 'Misiones'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab)
                setShowMobileList(true)
              }}
              className={`text-[9px] md:text-[10px] font-sans font-600 tracking-[0.15em] md:tracking-[0.25em] uppercase px-2 md:px-3 py-1 transition-colors whitespace-nowrap flex-shrink-0 ${
                tab === activeTab
                  ? 'text-[var(--gold)] border-b-2 border-[var(--gold)]'
                  : 'text-muted-foreground/50 hover:text-muted-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Indicadores de peso y monedas - oculto en mobile muy pequeno */}
        <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
          <span className="text-[8px] md:text-[9px] font-sans tracking-widest text-muted-foreground/40 uppercase">
            Peso: 287/300
          </span>
          <span className="text-muted-foreground/30 text-xs" aria-hidden="true">◆</span>
          <span className="text-[8px] md:text-[9px] font-sans tracking-widest text-[var(--gold)] uppercase">
            1,240
          </span>
          <span className="text-[8px] md:text-[9px] font-sans tracking-widest text-muted-foreground/40 uppercase">Monedas</span>
        </div>
      </header>

      {/* ================================================================= */}
      {/* CUERPO PRINCIPAL: Contenido segun tab activo                      */}
      {/* ================================================================= */}
      <div className="relative z-10 flex flex-col md:flex-row flex-1 overflow-hidden">
        {activeTab === 'Armadura' ? (
          /* ------------------------------------------------------------- */
          /* Vista de Armadura: Grilla de anillos + panel de detalle       */
          /* ------------------------------------------------------------- */
          <ArmorView items={ringsData} />
        ) : activeTab === 'Misiones' ? (
          /* ------------------------------------------------------------- */
          /* Vista de Misiones: Lista lateral + anillo con lore            */
          /* ------------------------------------------------------------- */
          <>
            {/* Columna izquierda: Lista de misiones */}
            {/* En mobile: ocupa todo si showMobileList es true */}
            <aside
              className={`
                w-full md:w-[30%] flex-shrink-0 flex flex-col overflow-hidden
                ${showMobileList ? 'flex' : 'hidden md:flex'}
              `}
              style={{
                background: 'oklch(0.07 0.007 235 / 0.88)',
                borderRight: '1px solid var(--skyrim-border)',
              }}
              aria-label="Lista de misiones"
            >
              <QuestList
                activeItems={inventoryData.slice(1)}
                completedItems={completedQuestsData}
                activeId={activeId}
                onSelect={handleSelect}
              />
            </aside>

            {/* Columna derecha: Vista del anillo seleccionado */}
            {/* En mobile: ocupa todo si showMobileList es false */}
            <section
              className={`
                flex-1 relative flex flex-col items-center justify-center overflow-hidden
                ${!showMobileList ? 'flex' : 'hidden md:flex'}
              `}
              style={{ background: 'oklch(0.055 0.005 235 / 0.6)' }}
              aria-label="Vista del objeto"
            >
              {/* Boton para volver a la lista en mobile */}
              <button
                onClick={() => setShowMobileList(true)}
                className="absolute top-3 left-3 z-20 md:hidden flex items-center gap-1.5 px-2 py-1 text-[10px] font-sans tracking-widest uppercase text-muted-foreground/70 hover:text-foreground transition-colors"
                style={{
                  background: 'oklch(0.08 0.007 235 / 0.9)',
                  border: '1px solid var(--skyrim-border)',
                }}
              >
                <span aria-hidden="true">←</span>
                Misiones
              </button>

              {/* Brillo sutil central */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.95 0.01 240 / 0.02) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />
              {/* Componente de visualizacion del anillo */}
              <div className="w-full h-full flex items-center justify-center px-4">
                <RingView item={displayItem} visible={visible} />
              </div>
            </section>
          </>
        ) : (
          /* ------------------------------------------------------------- */
          /* Estado vacio para otros tabs (Armas, Pociones, Miscelaneo)    */
          /* ------------------------------------------------------------- */
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-4">
            <div
              className="w-12 md:w-16 h-12 md:h-16 rotate-45 opacity-10"
              style={{ border: '2px solid var(--gold)' }}
              aria-hidden="true"
            />
            <p className="text-[10px] md:text-[11px] font-sans tracking-[0.3em] uppercase text-muted-foreground/30 text-center">
              {activeTab} — Sin objetos
            </p>
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* FOOTER: Barra inferior con atajos de gamepad                      */}
      {/* ================================================================= */}
      <footer
        className="relative z-10 flex items-center justify-center gap-4 md:gap-8 px-3 md:px-6 py-1 md:py-1.5 flex-shrink-0"
        style={{
          background: 'oklch(0.06 0.006 240 / 0.92)',
          borderTop: '1px solid var(--skyrim-border)',
        }}
      >
        {/* Botones de accion con teclas - menos botones en mobile */}
        {[
          { key: 'A', label: 'Tomar' },
          { key: 'X', label: 'Equipar' },
          { key: 'Y', label: 'Soltar', hideOnMobile: true },
          { key: 'B', label: 'Cerrar' },
        ].map(({ key, label, hideOnMobile }) => (
          <div
            key={key}
            className={`flex items-center gap-1 md:gap-1.5 ${hideOnMobile ? 'hidden md:flex' : 'flex'}`}
          >
            <span
              className="text-[8px] md:text-[9px] font-sans font-600 tracking-wider px-1 md:px-1.5 py-0.5 text-[var(--gold)]"
              style={{ border: '1px solid var(--gold-dim)', borderRadius: '2px' }}
            >
              {key}
            </span>
            <span className="text-[8px] md:text-[9px] font-sans tracking-widest uppercase text-muted-foreground/50">
              {label}
            </span>
          </div>
        ))}
      </footer>
    </main>
  )
}