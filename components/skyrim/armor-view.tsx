/**
 * =========================================================================
 * ARMOR VIEW - Vista de armaduras (anillos)
 * =========================================================================
 * 
 * Componente que muestra una grilla de anillos en la seccion "Armadura"
 * del inventario. Al seleccionar un anillo, muestra sus detalles completos.
 * 
 * Responsivo:
 * - Desktop: Grilla a la izquierda (45%), detalle a la derecha (55%)
 * - Mobile: Grilla a pantalla completa, detalle en overlay
 */

'use client'

import { InventoryItem } from './inventory-data'

interface ArmorViewProps {
  items: InventoryItem[]
}

export function ArmorView({ items }: ArmorViewProps) {
  // Solo mostrar el primer anillo del array (hardcodeado)
  const ring = items[0];
  if (!ring) return <div className="p-4 md:p-8 text-center text-muted-foreground/60">No hay anillo para mostrar.</div>;

  return (
    <div className="flex flex-col items-center justify-start md:justify-center flex-1 p-4 md:p-8 overflow-y-auto">
      <div className="flex flex-col items-center w-full max-w-lg">
        {/* Imagen del anillo */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 mb-3 md:mb-4 flex-shrink-0">
          <img src={ring.imageUrl} alt={ring.ringName} className="w-full h-full object-contain" />
        </div>

        {/* Nombre del anillo */}
        <h2 className="text-sm md:text-lg font-serif font-bold text-[var(--gold)] mb-2 text-center uppercase tracking-widest px-2 line-clamp-2">
          {ring.ringName}
        </h2>

        {/* Lore/Descripción */}
        <p className="text-[10px] md:text-sm text-center text-foreground/80 mb-4 italic px-2">
          {ring.lore}
        </p>

        {/* Sección de Encantamientos */}
        <div className="w-full">
          <p className="text-[9px] md:text-xs font-sans tracking-widest text-[var(--gold-dim)] uppercase mb-2 text-center">Encantamientos</p>
          {ring.enchantments.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5 md:gap-2 justify-center px-2">
              {ring.enchantments.map((e, idx) => (
                <li key={idx} className="flex flex-col items-center gap-0.5 bg-black/20 rounded px-1.5 md:px-2 py-1 text-[8px] md:text-xs flex-shrink-0">
                  <span className="text-xs md:text-sm">{e.icon}</span>
                  <span className="font-bold text-center leading-tight">{e.label}</span>
                  <span className="text-muted-foreground/70 text-[7px] md:text-[8px] text-center leading-tight">{e.value}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-[9px] md:text-[10px] text-muted-foreground/60 px-2">Agrega encantamientos a gusto en el código.</p>
          )}
        </div>
      </div>
    </div>
  );
}

