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
    id: 'Dovah',
    questTitle: 'Dovah',
    location: 'Tamriel',
    date: 'Fecha: 7 Frostfall',
    imageUrl: '/images/Dovah.png',
    ringName: 'Anillo de Dovah',
    lore:
      'Dovah adopta la forma de un antiguo guardián: un cráneo de caballo coronado por cuernos de toro, símbolo de lo que resiste y de lo que avanza sin rendirse. Fue hallado en tierras del sur, donde el viento recorre montañas y lagos cargando historias que no se olvidan.Pero su verdadero poder no reside en su forma, sino en su naturaleza. Dovah no es un anillo estático: cambia. Aprende. Con cada lugar que visita, absorbe fragmentos del mundo —fe, recuerdos, silencios— y los transforma en bendiciones que guarda en su esencia.Sin embargo, no entrega su poder a cualquiera. Sus dones se manifiestan plenamente solo en manos de quien reconoce como su verdadero origen… como si, más que pertenecer a alguien, siempre hubiera estado esperando volver.',
    enchantments: [
      { icon: '🌊', label: 'Corriente Serena', value: 'Aumenta la capacidad de avanzar sin perder lo importante.' },
      { icon: '🌱', label: 'Crecimiento Silencioso', value: 'Las experiencias pasadas fortalecen la forma de vincularse en el presente.' },
      { icon: '⛪', label: 'Fe Persistente', value: 'La fuerza de lo verdadero crece con el tiempo.' },
      { icon: '🎣', label: 'Paciencia Serena', value: 'Aumenta la paciencia del portador.' },
      { icon: '🧉', label: 'Ritual Compartido', value: 'Mejora la conexión en momentos simples.' },
    ],
  },
  {
    id: 'destino',
    questTitle: 'Destino Final',
    location: 'La Plata',
    date: 'Fecha: 30 Last Seed',
    imageUrl: '/images/catedral-de-la-plata.webp',
    ringName: 'Anillo del Destino Final',
    lore:
      'Dovah ha recorrido caminos, acumulado recuerdos… pero aún no ha cumplido su propósito.No todo viaje termina donde empezó. Algunos encuentran su verdadero sentido al regresar.El anillo aún no ha sido devuelto.Pero no se trata solo de un objeto… sino de a quién decide volver.',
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
    id: 'lujan',
    questTitle: 'Basilica',
    location: 'Lujan',
    date: 'Fecha: 12 Hearthfire',
    imageUrl: '/images/lujan.jpg',
    ringName: 'Anillo de Lujan',
    completed: true,
    lore:
      'Dovah no fue creado en un solo lugar, ni en un solo momento. Su esencia cambia con cada paso que da quien lo porta.En su paso por las tierras sagradas de Luján, el anillo fue expuesto a antiguas plegarias y silencios cargados de fe. Desde entonces, su brillo se volvió más sereno… como si hubiera aprendido a esperar.No protege a cualquiera. Solo responde a aquello que considera verdadero.',
    enchantments: [
      { icon: '❤️', label: 'Vinculo Eterno', value: '+50 Resistencia al desamor' },
      { icon: '✨', label: 'Gracia de Mara', value: 'Restaura 15 pts de Salud/seg' },
      { icon: '🌙', label: 'Luz Lunar', value: 'Aumenta Carisma en 25 pts' },
      { icon: '🛡️', label: 'Aura Sagrada', value: 'Resistencia Magica +20%' },
    ],
  },
  {
    id: 'Rio uruguay',
    questTitle: 'Rio uruguay',
    location: 'Monte caseros',
    date: 'Fecha: 5 Sun\'s Dawn',
    imageUrl: '/images/Rio uruguay.jpg',
    ringName: 'Documento de Union',
    completed: true,
    lore:
      'A orillas de un río que no se detiene, Dovah fue expuesto al fluir constante del mundo.Las aguas del Uruguay no guardan nada… lo llevan. Sin embargo, en su paso, conectan orillas lejanas y recorren distancias sin perder su rumbo.Desde entonces, el anillo comprendió que avanzar no siempre es dejar atrás.',
    enchantments: [
      { icon: '📜', label: 'Sello Oficial', value: 'Legitimidad +100%' },
      { icon: '🏛️', label: 'Bendicion Legal', value: 'Reconocimiento universal' },
    ],
  },
  {
    id: 'pescar',
    questTitle: 'Pescar',
    location: 'Laguna olla sagrada',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/Pesca.jpg',
    ringName: 'Fortuna Divina',
    completed: true,
    lore:
      'En una laguna donde el tiempo parece moverse más lento, Dovah fue llevado a reposar entre aguas calmas y reflejos silenciosos.Allí no hubo prisa ni destino inmediato. Solo la espera… y la certeza de que algunas cosas llegan cuando deben llegar.Desde entonces, el anillo guarda en su esencia la lección de las aguas: no todo se fuerza.',
    enchantments: [
      { icon: '🕊️', label: 'Fortuna Divina', value: 'Proteccion celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonia espiritual +50' },
    ],
  },
  {
    id: '9 de julio',
    questTitle: 'Catedral',
    location: '9 de julio',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/9 de julio.jpg',
    ringName: 'Fortuna Divina',
    completed: true,
    lore:
      'Ante una torre que se alza sobre la ciudad, Dovah fue llevado a un lugar aún no compartido.No todas las experiencias ocurren en el momento. Algunas esperan… el instante correcto y la compañía adecuada.El anillo no absorbió fe en este sitio, sino intención. Una promesa simple: volver, pero no en soledad.',
    enchantments: [
      { icon: '🕊️', label: 'Fortuna Divina', value: 'Proteccion celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonia espiritual +50' },
    ],
  },
  {
    id: 'Rodolfo',
    questTitle: 'Rodolfo',
    location: 'Campo el alazan',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/Rodolfo.jpg',
    ringName: 'Fortuna Divina',
    completed: true,
    lore:
      'En un encuentro inesperado, Dovah reposó junto a un pequeño guardián hecho a mano: Rodolfo.No todos los regalos nacen para quedarse en el tiempo… pero algunos dejan algo más valioso que su presencia.Lo que fue creado con intención sincera no se pierde; se transforma. Y en esa transformación, el portador aprende a mirar distinto, a sentir distinto.Dovah no guardó este recuerdo como algo que fue… sino como parte de lo que ahora es.',
    enchantments: [
      { icon: '🕊️', label: 'Fortuna Divina', value: 'Proteccion celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonia espiritual +50' },
    ],
  },
  {
    id: 'Campo el alazan',
    questTitle: 'Campo vacio',
    location: 'Campo el alazan',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/Campo.jpg',
    ringName: 'Fortuna Divina',
    completed: true,
    lore:
      'Dovah fue llevado a un lugar donde el mundo se extiende sin límites visibles. Allí, donde no hay muros ni ecos de voces antiguas, el anillo permaneció en silencio.No todo viaje deja una marca. Algunas solo enseñan a mirar.',
    enchantments: [
      { icon: '🕊️', label: 'Fortuna Divina', value: 'Proteccion celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonia espiritual +50' },
    ],
  },
  {
    id: 'Mate',
    questTitle: 'Mate mas grande del mundo',
    location: 'Gualeguaychú',
    date: 'Fecha: 15 Rain\'s Hand',
    imageUrl: '/images/Mate.jpg',
    ringName: 'Fortuna Divina',
    completed: true,
    lore:
      'Antes un símbolo gigante en medio del camino, Dovah fue llevado ante algo simple… pero significativo.El mate no es solo una costumbre, sino un momento: pausa, charla, compañía.No importa el tamaño ni el lugar. Lo que le da valor es con quién se comparte.Desde entonces, el anillo guarda una intención clara: que algunos momentos no sean vividos en soledad.',
    enchantments: [
      { icon: '🕊️', label: 'Fortuna Divina', value: 'Proteccion celestial permanente' },
      { icon: '🔔', label: 'Campanas del Alba', value: 'Armonia espiritual +50' },
    ],
  },

]
// ---------------------------------------------------------------------
// Datos: Anillos equipables (Vista Armadura)
// ---------------------------------------------------------------------
export const ringsData: InventoryItem[] = [
  {
    id: 'anillo-pacto-4',
    questTitle: 'Anillo del Pacto +4',
    location: 'La Plata',
    date: 'Fecha: 4to Mes',
    // 👇 Esta noche cambiá esto por el nombre real de la foto que subas a public/images/
    imageUrl: '/images/anillo-del-pacto.jpeg',
    ringName: 'Anillo del Pacto +4',
    lore:
      'Forjado tras la misteriosa desaparición de una reliquia anterior. Este artefacto fue templado con cuatro gemas de alma —una por cada mes compartido— para vincularse de forma inseparable a su portadora. Quienes lo llevan aseguran que ningún jefe final ni lunes por la mañana puede quebrar este pacto.',
    enchantments: [
      { icon: '✨', label: 'Fortificar Vínculo (+4)', value: 'Regeneración de energía y buen humor al estar juntos.' },
      { icon: '🛡️', label: 'Inmunidad al Olvido', value: 'Protección total contra la pérdida de reliquias.' },
      { icon: '🍀', label: 'Protección de Travesía', value: 'Resistencia a la mala suerte y días difíciles.' },
      { icon: '🔥', label: 'Llama Compartida', value: '+40% de suerte en cada nueva aventura de a dos.' },
    ],
  },
  // Dovah queda segundo en la lista, reutilizando sus mismos datos
  inventoryData[0],
]