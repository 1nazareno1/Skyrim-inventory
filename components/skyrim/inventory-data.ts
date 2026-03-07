export interface Enchantment {
  icon: string
  label: string
  value: string
}

export interface InventoryItem {
  id: string
  questTitle: string
  location: string
  date: string
  imageUrl: string
  lore: string
  enchantments: Enchantment[]
  ringName: string
  completed?: boolean
}

export const inventoryData: InventoryItem[] = [
  {
    id: 'lujan',
    questTitle: 'Luján',
    location: 'Bendición de Mara',
    date: 'Fecha: 12 Hearthfire',
    imageUrl: '/images/ring-lujan.jpg',
    ringName: 'Anillo de Luján',
    lore:
      'Forjado bajo la luna llena en las tierras sagradas de Luján, este anillo fue ungido por las manos de los sacerdotes de Mara. Dicen los antiguos textos que quien lo porte será guiado por el amor eterno, sus lazos nunca quebrados por el tiempo ni la distancia. El metal dorado fue extraído de las profundidades de la montaña y purificado con el canto de mil almas benditas.',
    enchantments: [
      { icon: '❤️', label: 'Vínculo Eterno', value: '+50 Resistencia al desamor' },
      { icon: '✨', label: 'Gracia de Mara', value: 'Restaura 15 pts de Salud/seg' },
      { icon: '🌙', label: 'Luz Lunar', value: 'Aumenta Carisma en 25 pts' },
      { icon: '🛡️', label: 'Aura Sagrada', value: 'Resistencia Mágica +20%' },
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
      'Hallado en las ruinas de una fortaleza Nord en las estepas del campo abierto, este anillo de plata lleva grabados los juramentos de los antiguos guerreros que juraron proteger sus tierras. El frío del norte lo templó, y los vientos del campo lo purificaron. Se dice que ninguna tormenta puede doblegar al portador de esta joya ancestral, pues lleva consigo el espíritu inquebrantable del norte.',
    enchantments: [
      { icon: '⚡', label: 'Fortaleza Nord', value: '+30 Resistencia al Frío' },
      { icon: '💪', label: 'Juramento del Campo', value: 'Estamina +40 pts' },
      { icon: '🌬️', label: 'Espíritu Salvaje', value: 'Velocidad de movimiento +15%' },
      { icon: '🏔️', label: 'Raíces Profundas', value: 'Reduce daño recibido en 12 pts' },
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
      'La oscuridad de La Plata vio nacer este artefacto en el crisol de lo inevitable. Tallado en obsidiana pura y entretejido con hilos de maná primordial, este anillo no fue creado — fue convocado por el destino mismo. Las runas que adornan su superficie narran una profecía sin fin, un ciclo eterno donde el portador se convierte en el eje sobre el cual gira el universo. Su poder es absoluto. Su precio, incalculable.',
    enchantments: [
      { icon: '🔮', label: 'Presciencia', value: 'Revela enemigos en 50 metros' },
      { icon: '💀', label: 'Marca del Destino', value: 'Daño mágico +35 pts' },
      { icon: '⚗️', label: 'Transmutación', value: 'Maná máximo +60 pts' },
      { icon: '🌑', label: 'Sombra Eterna', value: 'Invisibilidad por 30 segundos/día' },
    ],
  },
]

export const completedQuestsData: InventoryItem[] = [
  {
    id: 'civil',
    questTitle: 'Civil',
    location: 'Registro Municipal',
    date: 'Fecha: 5 Sun\'s Dawn',
    imageUrl: '/images/ring-lujan.jpg',
    ringName: 'Documento de Unión',
    completed: true,
    lore:
      'El antiguo pergamino del Registro Municipal sellado con la cera de los Ancianos. Este documento vincula dos almas bajo las leyes de los hombres, un contrato sagrado que trasciende las eras. Las firmas en su superficie brillan con una luz tenue, testimonio de un pacto inquebrantable.',
    enchantments: [
      { icon: '📜', label: 'Sello Oficial', value: 'Legitimidad +100%' },
      { icon: '🏛️', label: 'Bendición Legal', value: 'Reconocimiento universal' },
    ],
  },
  {
    id: 'iglesia',
    questTitle: 'Iglesia',
    location: 'Templo de los Nueve',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/ring-campo.jpg',
    ringName: 'Bendición Sagrada',
    completed: true,
    lore:
      'Bajo los arcos del Templo de los Nueve, donde la luz divina atraviesa los vitrales ancestrales, se realizó la ceremonia sagrada. Los cánticos de los sacerdotes resonaron en las piedras milenarias mientras el incienso ascendía hacia los cielos. Una unión bendecida por los dioses.',
    enchantments: [
      { icon: '🕊️', label: 'Gracia Divina', value: 'Protección celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonía espiritual +50' },
    ],
  },
]
