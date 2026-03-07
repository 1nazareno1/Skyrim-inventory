'use client'

import { InventoryItem } from './inventory-data'

interface QuestListProps {
  items: InventoryItem[]
  activeId: string
  onSelect: (id: string) => void
}

export function QuestList({ items, activeId, onSelect }: QuestListProps) {
  return (
    <nav
      className="flex flex-col w-full h-full"
      aria-label="Lista de misiones"
    >
      {/* Header */}
      <div className="px-4 py-3 mb-2 border-b border-[var(--skyrim-border)]">
        <p className="text-[10px] font-sans font-600 tracking-[0.25em] text-[var(--gold-dim)] uppercase">
          Misiones Activas
        </p>
      </div>

      {/* Category divider */}
      <div className="px-4 py-1 mb-1">
        <p className="text-[9px] font-sans tracking-[0.3em] text-muted-foreground uppercase opacity-60">
          Misc
        </p>
      </div>

      {/* Quest items */}
      <ul className="flex flex-col gap-0.5 px-2 flex-1 overflow-y-auto skyrim-scrollbar">
        {items.map((item) => {
          const isActive = item.id === activeId
          return (
            <li key={item.id}>
              <button
                onClick={() => onSelect(item.id)}
                className={`
                  w-full text-left px-3 py-2.5 transition-all duration-200 group
                  flex items-center gap-3 relative
                  ${isActive
                    ? 'bg-[var(--gold)]/10 text-[var(--parchment)]'
                    : 'text-foreground/70 hover:bg-white/5 hover:text-foreground'
                  }
                `}
                aria-current={isActive ? 'page' : undefined}
              >
                {/* Active diamond indicator */}
                <span
                  className={`
                    flex-shrink-0 w-2 h-2 rotate-45 transition-all duration-200
                    ${isActive
                      ? 'bg-[var(--gold)] shadow-[0_0_8px_var(--gold)]'
                      : 'bg-transparent border border-foreground/20 group-hover:border-foreground/50'
                    }
                  `}
                  aria-hidden="true"
                />

                <span className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className={`
                      text-sm font-sans font-600 tracking-widest uppercase leading-none truncate
                      ${isActive ? 'text-[var(--gold)]' : ''}
                    `}
                  >
                    {item.questTitle}
                  </span>
                  <span className="text-[10px] font-sans tracking-wider uppercase text-muted-foreground truncate">
                    {item.location}
                  </span>
                  <span className="text-[9px] font-sans tracking-wide text-muted-foreground/60">
                    {item.date}
                  </span>
                </span>

                {/* Active glow line */}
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

      {/* Bottom divider hints */}
      <div className="mt-auto px-4 py-3 border-t border-[var(--skyrim-border)]">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-sans tracking-widest text-muted-foreground/50 uppercase">
              [E] Seleccionar
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-sans tracking-widest text-muted-foreground/50 uppercase">
              [Tab] Inventario
            </span>
          </div>
        </div>
      </div>
    </nav>
  )
}
