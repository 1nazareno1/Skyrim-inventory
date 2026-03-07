'use client'

import { useState } from 'react'
import Image from 'next/image'
import { inventoryData, completedQuestsData } from '@/components/skyrim/inventory-data'
import { QuestList } from '@/components/skyrim/quest-list'
import { RingView } from '@/components/skyrim/ring-view'
import { StatsCard } from '@/components/skyrim/stats-card'
import { ArmorView } from '@/components/skyrim/armor-view'

type Tab = 'Armas' | 'Armadura' | 'Pociones' | 'Misceláneo' | 'Misiones'

export function SkyrimInventory() {
  const allItems = [...inventoryData, ...completedQuestsData]
  const [activeTab, setActiveTab] = useState<Tab>('Misiones')
  const [activeId, setActiveId] = useState(inventoryData[0].id)
  const [displayId, setDisplayId] = useState(inventoryData[0].id)
  const [visible, setVisible] = useState(true)

  const activeItem = allItems.find((i) => i.id === activeId)!
  const displayItem = allItems.find((i) => i.id === displayId)!

  function handleSelect(id: string) {
    if (id === activeId) return
    // Fade out
    setVisible(false)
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
      {/* Background layer: blurry forest image at 20% opacity */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/bg-skyrim.jpg"
          alt=""
          fill
          className="object-cover opacity-20 blur-sm scale-105"
          priority
          sizes="100vw"
        />
        {/* Radial vignette overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 20%, oklch(0.04 0.005 240 / 0.7) 70%, oklch(0.02 0 0) 100%)',
          }}
        />
      </div>

      {/* Top bar — SkyUI-style header */}
      <header
        className="relative z-10 flex items-center justify-between px-6 py-2 flex-shrink-0"
        style={{
          background: 'oklch(0.06 0.006 240 / 0.92)',
          borderBottom: '1px solid var(--skyrim-border)',
        }}
      >
        <div className="flex items-center gap-4">
          {/* Tab indicators */}
          {['Armas', 'Armadura', 'Pociones', 'Misceláneo', 'Misiones'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as Tab)}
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

      {/* Main body */}
      <div className="relative z-10 flex flex-1 overflow-hidden">
        {activeTab === 'Armadura' ? (
          <ArmorView items={allItems} />
        ) : activeTab === 'Misiones' ? (
          <>
            {/* Left column (30%) — Quest list */}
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

            {/* Right column (70%) — Ring display + lore */}
            <section
              className="flex-1 relative flex items-center justify-center overflow-hidden"
              style={{ background: 'oklch(0.055 0.005 235 / 0.6)' }}
              aria-label="Vista del objeto"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.78 0.12 80 / 0.03) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="w-full h-full flex items-center justify-center pb-16">
                <RingView item={displayItem} visible={visible} />
              </div>
              <StatsCard item={displayItem} visible={visible} />
            </section>
          </>
        ) : (
          /* Placeholder for other tabs */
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

      {/* Bottom hint bar */}
      <footer
        className="relative z-10 flex items-center justify-center gap-8 px-6 py-1.5 flex-shrink-0"
        style={{
          background: 'oklch(0.06 0.006 240 / 0.92)',
          borderTop: '1px solid var(--skyrim-border)',
        }}
      >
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
