/**
 * =========================================================================
 * INVENTORY DATA - Datos del inventario de anillos
 * =========================================================================
 * 
 * Este archivo contiene los tipos y datos estaticos de los objetos
 * del inventario. Incluye:
 * 
 * - Interfaces TypeScript para los tipos de datos
 * - inventoryData: Misiones/anillos activos (pendientes)
 * - completedQuestsData: Misiones/anillos completados
 * 
 * Cada item tiene:
 * - Informacion basica (id, titulo, ubicacion, fecha)
 * - Imagen del anillo
 * - Texto de lore (descripcion narrativa)
 * - Lista de encantamientos con iconos
 * =========================================================================
 */

// ---------------------------------------------------------------------
// Interfaces de tipos
// ---------------------------------------------------------------------

/**
 * Encantamiento de un anillo
 */
export interface Enchantment {
  icon: string    // Emoji representativo
  label: string   // Nombre del encantamiento
  value: string   // Efecto/valor del encantamiento
}

/**
 * Item del inventario (anillo/mision)
 */
export interface InventoryItem {
  id: string              // Identificador unico
  questTitle: string      // Titulo de la mision
  location: string        // Ubicacion donde se obtiene
  date: string            // Fecha en formato Skyrim
  imageUrl: string        // Ruta a la imagen del anillo
  lore: string            // Descripcion narrativa extensa
  enchantments: Enchantment[]  // Lista de encantamientos
  ringName: string        // Nombre del anillo
  completed?: boolean     // Si la mision esta completada
}

// ---------------------------------------------------------------------
// Datos: Misiones Activas
// ---------------------------------------------------------------------
export const inventoryData: InventoryItem[] = [
  {
    id: 'lujan',
    questTitle: 'Lujan',
    location: 'Bendicion de Mara',
    date: 'Fecha: 12 Hearthfire',
    imageUrl: '/images/ring-lujan.jpg',
    ringName: 'Anillo de Lujan',
    lore:
      'Forjado bajo la luna llena en las tierras sagradas de Lujan, este anillo fue ungido por las manos de los sacerdotes de Mara. Dicen los antiguos textos que quien lo porte sera guiado por el amor eterno, sus lazos nunca quebrados por el tiempo ni la distancia. El metal dorado fue extraido de las profundidades de la montana y purificado con el canto de mil almas benditas.',
    enchantments: [
      { icon: '❤️', label: 'Vinculo Eterno', value: '+50 Resistencia al desamor' },
      { icon: '✨', label: 'Gracia de Mara', value: 'Restaura 15 pts de Salud/seg' },
      { icon: '🌙', label: 'Luz Lunar', value: 'Aumenta Carisma en 25 pts' },
      { icon: '🛡️', label: 'Aura Sagrada', value: 'Resistencia Magica +20%' },
    ],
  },
  {
    id: 'campo',
    questTitle: 'Campo',
    location: 'Refugio Nord',
    date: 'Fecha: 7 Frostfall',
    imageUrl: '/images/ring-campo.jpg',
    ringName: 'Anillo del Refugio Nord',
    lore:
      'Hallado en las ruinas de una fortaleza Nord en las estepas del campo abierto, este anillo de plata lleva grabados los juramentos de los antiguos guerreros que juraron proteger sus tierras. El frio del norte lo templo, y los vientos del campo lo purificaron. Se dice que ninguna tormenta puede doblegar al portador de esta joya ancestral, pues lleva consigo el espiritu inquebrantable del norte.',
    enchantments: [
      { icon: '⚡', label: 'Fortaleza Nord', value: '+30 Resistencia al Frio' },
      { icon: '💪', label: 'Juramento del Campo', value: 'Estamina +40 pts' },
      { icon: '🌬️', label: 'Espiritu Salvaje', value: 'Velocidad de movimiento +15%' },
      { icon: '🏔️', label: 'Raices Profundas', value: 'Reduce dano recibido en 12 pts' },
    ],
  },
  {
    id: 'destino',
    questTitle: 'Destino Final',
    location: 'La Plata',
    date: 'Fecha: 30 Last Seed',
    imageUrl: '/images/ring-destino.jpg',
    ringName: 'Anillo del Destino Final',
    lore:
      'La oscuridad de La Plata vio nacer este artefacto en el crisol de lo inevitable. Tallado en obsidiana pura y entretejido con hilos de mana primordial, este anillo no fue creado — fue convocado por el destino mismo. Las runas que adornan su superficie narran una profecia sin fin, un ciclo eterno donde el portador se convierte en el eje sobre el cual gira el universo. Su poder es absoluto. Su precio, incalculable.',
    enchantments: [
      { icon: '🔮', label: 'Presciencia', value: 'Revela enemigos en 50 metros' },
      { icon: '💀', label: 'Marca del Destino', value: 'Dano magico +35 pts' },
      { icon: '⚗️', label: 'Transmutacion', value: 'Mana maximo +60 pts' },
      { icon: '🌑', label: 'Sombra Eterna', value: 'Invisibilidad por 30 segundos/dia' },
    ],
  },
]

// ---------------------------------------------------------------------
// Datos: Misiones Cumplidas
// ---------------------------------------------------------------------
export const completedQuestsData: InventoryItem[] = [
  {
    id: 'civil',
    questTitle: 'Civil',
    location: 'Registro Municipal',
    date: 'Fecha: 5 Sun\'s Dawn',
    imageUrl: '/images/ring-lujan.jpg',
    ringName: 'Documento de Union',
    completed: true,
    lore:
      'El antiguo pergamino del Registro Municipal sellado con la cera de los Ancianos. Este documento vincula dos almas bajo las leyes de los hombres, un contrato sagrado que trasciende las eras. Las firmas en su superficie brillan con una luz tenue, testimonio de un pacto inquebrantable.',
    enchantments: [
      { icon: '📜', label: 'Sello Oficial', value: 'Legitimidad +100%' },
      { icon: '🏛️', label: 'Bendicion Legal', value: 'Reconocimiento universal' },
    ],
  },
  {
    id: 'iglesia',
    questTitle: 'Iglesia',
    location: 'Templo de los Nueve',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/ring-campo.jpg',
    ringName: 'Bendicion Sagrada',
    completed: true,
    lore:
      'Bajo los arcos del Templo de los Nueve, donde la luz divina atraviesa los vitrales ancestrales, se realizo la ceremonia sagrada. Los canticos de los sacerdotes resonaron en las piedras milenarias mientras el incienso ascendia hacia los cielos. Una union bendecida por los dioses.',
    enchantments: [
      { icon: '🕊️', label: 'Gracia Divina', value: 'Proteccion celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonia espiritual +50' },
    ],
  },
]
