/**
 * =========================================================================
 * QUEST LIST - Lista de misiones del inventario
 * =========================================================================
 * 
 * Componente que muestra la lista de misiones dividida en dos secciones:
 * - Misiones Activas: misiones pendientes de completar
 * - Misiones Cumplidas: misiones ya completadas (con indicador verde)
 * 
 * Responsivo: Ajusta padding y tamano de fuentes en mobile
 * 
 * Props:
 * - activeItems: Array de misiones activas
 * - completedItems: Array de misiones completadas
 * - activeId: ID de la mision actualmente seleccionada
 * - onSelect: Callback cuando se selecciona una mision
 * =========================================================================
 */

'use client'

import { InventoryItem } from './inventory-data'

// ---------------------------------------------------------------------
// Tipos de propiedades de los componentes
// ---------------------------------------------------------------------
interface QuestListProps {
  activeItems: InventoryItem[]
  completedItems: InventoryItem[]
  activeId: string
  onSelect: (id: string) => void
}

interface QuestItemProps {
  item: InventoryItem
  isActive: boolean
  isCompleted: boolean
  onSelect: (id: string) => void
}

// ---------------------------------------------------------------------
// Componente: Item individual de mision
// ---------------------------------------------------------------------
function QuestItem({ item, isActive, isCompleted, onSelect }: QuestItemProps) {
  return (
    <li>
      <button
        onClick={() => onSelect(item.id)}
        className={`
          w-full text-left px-3 py-2 md:py-2.5 transition-all duration-200 group
          flex items-center gap-2 md:gap-3 relative
          ${isActive
            ? 'bg-[var(--gold)]/10 text-[var(--parchment)]'
            : 'text-foreground/70 hover:bg-white/5 hover:text-foreground'
          }
          ${isCompleted ? 'opacity-70' : ''}
        `}
        aria-current={isActive ? 'page' : undefined}
      >
        {/* Indicador visual: diamante (activa) o circulo (completada) */}
        <span
          className={`
            flex-shrink-0 w-1.5 h-1.5 md:w-2 md:h-2 transition-all duration-200
            ${isCompleted
              ? 'rotate-0 rounded-full'
              : 'rotate-45'
            }
            ${isActive
              ? 'bg-[var(--gold)] shadow-[0_0_8px_var(--gold)]'
              : isCompleted
                ? 'bg-green-600/70 border border-green-500/50'
                : 'bg-transparent border border-foreground/20 group-hover:border-foreground/50'
            }
          `}
          aria-hidden="true"
        />

        {/* Contenido del item: titulo, ubicacion y fecha */}
        <span className="flex flex-col gap-0.5 min-w-0 flex-1">
          <span
            className={`
              text-[13px] md:text-sm font-sans font-600 tracking-widest uppercase leading-none truncate
              ${isActive ? 'text-[var(--gold)]' : ''}
              ${isCompleted && !isActive ? 'line-through decoration-green-600/50' : ''}
            `}
          >
            {item.questTitle}
          </span>
          <span className="text-[9px] md:text-[10px] font-sans tracking-wider uppercase text-muted-foreground truncate">
            {item.location}
          </span>
          <span className="text-[8px] md:text-[9px] font-sans tracking-wide text-muted-foreground/60">
            {item.date}
          </span>
        </span>

        {/* Linea lateral brillante cuando esta activo */}
        {isActive && (
          <span
            className="absolute left-0 top-0 bottom-0 w-0.5 bg-[var(--gold)] shadow-[0_0_6px_var(--gold)]"
            aria-hidden="true"
          />
        )}

        {/* Checkmark para misiones completadas */}
        {isCompleted && (
          <span className="ml-auto text-green-500/70 text-xs flex-shrink-0" aria-label="Completada">
            ✓
          </span>
        )}

        {/* Flecha indicadora en mobile */}
        <span className="md:hidden text-muted-foreground/30 text-xs flex-shrink-0" aria-hidden="true">
          →
        </span>
      </button>
    </li>
  )
}

// ---------------------------------------------------------------------
// Componente principal: Lista completa de misiones
// ---------------------------------------------------------------------
export function QuestList({ activeItems, completedItems, activeId, onSelect }: QuestListProps) {
  return (
    <nav
      className="flex flex-col w-full h-full"
      aria-label="Lista de misiones"
    >
      {/* ============================================================= */}
      {/* SECCION: Misiones Activas                                     */}
      {/* ============================================================= */}
      <div className="px-3 md:px-4 py-2 md:py-3 mb-1 border-b border-[var(--skyrim-border)]">
        <p className="text-[9px] md:text-[10px] font-sans font-600 tracking-[0.25em] text-[var(--gold-dim)] uppercase">
          Misiones Activas
        </p>
      </div>

      {/* Categoria */}
      <div className="px-3 md:px-4 py-1 mb-1">
        <p className="text-[8px] md:text-[9px] font-sans tracking-[0.3em] text-muted-foreground uppercase opacity-60">
          Misc
        </p>
      </div>

      {/* Lista de misiones activas */}
      <ul className="flex flex-col gap-0.5 px-1 md:px-2">
        {activeItems.map((item) => (
          <QuestItem
            key={item.id}
            item={item}
            isActive={item.id === activeId}
            isCompleted={false}
            onSelect={onSelect}
          />
        ))}
      </ul>

      {/* ============================================================= */}
      {/* SECCION: Misiones Cumplidas                                   */}
      {/* ============================================================= */}
      {completedItems.length > 0 && (
        <>
          <div className="px-3 md:px-4 py-2 md:py-3 mt-3 md:mt-4 mb-1 border-t border-b border-[var(--skyrim-border)]">
            <p className="text-[9px] md:text-[10px] font-sans font-600 tracking-[0.25em] text-green-600/80 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600/70" aria-hidden="true" />
              Misiones Cumplidas
            </p>
          </div>

          {/* Lista de misiones completadas */}
          <ul className="flex flex-col gap-0.5 px-1 md:px-2 flex-1 overflow-y-auto skyrim-scrollbar">
            {completedItems.map((item) => (
              <QuestItem
                key={item.id}
                item={item}
                isActive={item.id === activeId}
                isCompleted={true}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </>
      )}

      {/* ============================================================= */}
      {/* PIE: Atajos de teclado (oculto en mobile)                     */}
      {/* ============================================================= */}
      <div className="mt-auto px-3 md:px-4 py-2 md:py-3 border-t border-[var(--skyrim-border)] hidden md:block">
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

      {/* Hint tactil en mobile */}
      <div className="mt-auto px-3 py-2 border-t border-[var(--skyrim-border)] md:hidden">
        <p className="text-[9px] font-sans tracking-widest text-muted-foreground/40 uppercase text-center">
          Toca una mision para ver detalles
        </p>
      </div>
    </nav>
  )
}
