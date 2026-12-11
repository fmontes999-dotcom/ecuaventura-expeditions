export type Lang = 'es' | 'en'
export type Localized<T = string> = Record<Lang, T>
export type RegionKey = 'central' | 'south' | 'caribbean' | 'med' | 'north'

export const regionNames: Record<RegionKey, Localized> = {
  central: { es: 'Centroamérica', en: 'Central America' },
  south: { es: 'Sudamérica', en: 'South America' },
  caribbean: { es: 'Caribe', en: 'Caribbean' },
  med: { es: 'Mediterráneo', en: 'Mediterranean' },
  north: { es: 'Norteamérica', en: 'North America' },
}

export type Destination = {
  slug: string
  place: Localized
  region: RegionKey
  detail: Localized
  photo: string
  intro: Localized
  bestTime: Localized
  highlights: Localized<string[]>
  itinerary: Localized<string[]>
}

const unsplash = (id: string, width: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`
export const cardImage = (d: Destination) => unsplash(d.photo, 900)
export const heroImage = (d: Destination) => unsplash(d.photo, 2000)

export const destinations: Destination[] = [
  {
    slug: 'panama',
    place: { es: 'Panamá', en: 'Panama' },
    region: 'central',
    detail: { es: 'Canal y caribe', en: 'Canal & Caribbean' },
    photo: '1548013146-72479768bada',
    intro: {
      es: 'Un país pequeño que une dos océanos: rascacielos, historia colonial y cientos de islas de arena blanca a pocas horas de distancia.',
      en: 'A small country joining two oceans: skyscrapers, colonial history and hundreds of white-sand islands just a few hours apart.',
    },
    bestTime: { es: 'Diciembre a abril (estación seca)', en: 'December to April (dry season)' },
    highlights: {
      es: ['Esclusas de Miraflores en el Canal', 'Calles coloniales del Casco Viejo', 'Islas de Guna Yala (San Blas)', 'Naturaleza y playas de Bocas del Toro'],
      en: ['Miraflores Locks on the Canal', 'Colonial streets of Casco Viejo', 'Guna Yala islands (San Blas)', 'Nature and beaches in Bocas del Toro'],
    },
    itinerary: {
      es: ['Llegada a Ciudad de Panamá y paseo por la Cinta Costera', 'Canal de Panamá y tarde en el Casco Viejo', 'Traslado a San Blas y noche en una isla', 'Snorkel e islas de Guna Yala', 'Regreso a la ciudad y vuelo de vuelta'],
      en: ['Arrival in Panama City and a walk along the Cinta Costera', 'Panama Canal and an afternoon in Casco Viejo', 'Transfer to San Blas and a night on an island', 'Snorkelling and the Guna Yala islands', 'Back to the city and flight home'],
    },
  },
  {
    slug: 'colombia',
    place: { es: 'Colombia', en: 'Colombia' },
    region: 'south',
    detail: { es: 'Color y montaña', en: 'Colour & mountains' },
    photo: '1536098561742-ca998e48cbcc',
    intro: {
      es: 'Ciudades llenas de vida, montañas cafeteras y un Caribe amurallado. Colombia sorprende por su gente tanto como por sus paisajes.',
      en: 'Lively cities, coffee-growing mountains and a walled Caribbean town. Colombia surprises with its people as much as its landscapes.',
    },
    bestTime: { es: 'Diciembre a marzo y julio a agosto', en: 'December to March and July to August' },
    highlights: {
      es: ['Ciudad amurallada de Cartagena', 'Transformación urbana de Medellín', 'Palmas de cera del Valle de Cocora', 'Fincas del Eje Cafetero'],
      en: ["Cartagena's walled city", "Medellín's urban transformation", 'Wax palms of the Cocora Valley', 'Coffee farms in the Coffee Region'],
    },
    itinerary: {
      es: ['Llegada a Medellín y recorrido por la Comuna 13', 'Guatapé y la Piedra del Peñol', 'Eje Cafetero: finca de café y Valle de Cocora', 'Vuelo a Cartagena y atardecer en la muralla', 'Islas del Rosario y regreso'],
      en: ['Arrival in Medellín and a Comuna 13 tour', 'Guatapé and the Peñol Rock', 'Coffee Region: coffee farm and Cocora Valley', 'Flight to Cartagena and sunset on the city walls', 'Rosario Islands and departure'],
    },
  },
  {
    slug: 'republica-dominicana',
    place: { es: 'República Dominicana', en: 'Dominican Republic' },
    region: 'caribbean',
    detail: { es: 'Caribe auténtico', en: 'Authentic Caribbean' },
    photo: '1507525428034-b723cf961d3e',
    intro: {
      es: 'Playas de postal, la primera ciudad colonial de América y una alegría que se contagia con cada merengue.',
      en: 'Postcard beaches, the first colonial city in the Americas and a joy that spreads with every merengue.',
    },
    bestTime: { es: 'Diciembre a abril; ballenas en Samaná de enero a marzo', en: 'December to April; whales in Samaná from January to March' },
    highlights: {
      es: ['Zona Colonial de Santo Domingo', 'Playas de Punta Cana', 'Isla Saona', 'Avistamiento de ballenas en Samaná'],
      en: ['Colonial Zone of Santo Domingo', 'Punta Cana beaches', 'Saona Island', 'Whale watching in Samaná'],
    },
    itinerary: {
      es: ['Llegada a Punta Cana y descanso en la playa', 'Excursión a Isla Saona', 'Día libre o actividades acuáticas', 'Santo Domingo y su Zona Colonial', 'Regreso'],
      en: ['Arrival in Punta Cana and beach time', 'Saona Island excursion', 'Free day or water activities', 'Santo Domingo and its Colonial Zone', 'Departure'],
    },
  },
  {
    slug: 'aruba',
    place: { es: 'Aruba', en: 'Aruba' },
    region: 'caribbean',
    detail: { es: 'Isla de sol', en: 'Island of sunshine' },
    photo: '1505881502353-a1986add3762',
    intro: {
      es: 'Sol casi garantizado, aguas tranquilas y un paisaje desértico inesperado en pleno Caribe.',
      en: 'Near-guaranteed sunshine, calm waters and an unexpected desert landscape in the middle of the Caribbean.',
    },
    bestTime: { es: 'Todo el año (fuera de la zona de huracanes)', en: 'All year round (outside the hurricane belt)' },
    highlights: {
      es: ['Eagle Beach y Palm Beach', 'Parque Nacional Arikok', 'Calles coloridas de Oranjestad', 'Snorkel en Baby Beach'],
      en: ['Eagle Beach and Palm Beach', 'Arikok National Park', 'Colourful streets of Oranjestad', 'Snorkelling at Baby Beach'],
    },
    itinerary: {
      es: ['Llegada y atardecer en Eagle Beach', 'Recorrido 4x4 por el Parque Arikok', 'Snorkel y navegación', 'Oranjestad y compras', 'Regreso'],
      en: ['Arrival and sunset at Eagle Beach', '4x4 tour of Arikok Park', 'Snorkelling and sailing', 'Oranjestad and shopping', 'Departure'],
    },
  },
  {
    slug: 'curazao',
    place: { es: 'Curazao', en: 'Curaçao' },
    region: 'caribbean',
    detail: { es: 'Mar turquesa', en: 'Turquoise sea' },
    photo: '1544551763-46a013bb70d5',
    intro: {
      es: 'Fachadas de colores, calas escondidas y uno de los mejores fondos marinos del Caribe.',
      en: 'Colourful façades, hidden coves and some of the best diving in the Caribbean.',
    },
    bestTime: { es: 'Todo el año', en: 'All year round' },
    highlights: {
      es: ['Willemstad, Patrimonio de la Humanidad', 'Playas Kenepa y Cas Abao', 'Excursión a Klein Curaçao', 'Parque Nacional Christoffel'],
      en: ['Willemstad, a UNESCO World Heritage Site', 'Kenepa and Cas Abao beaches', 'Klein Curaçao day trip', 'Christoffel National Park'],
    },
    itinerary: {
      es: ['Llegada y paseo por Willemstad', 'Playas del oeste de la isla', 'Navegación a Klein Curaçao', 'Buceo o Parque Christoffel', 'Regreso'],
      en: ['Arrival and a stroll around Willemstad', 'Beaches on the west of the island', 'Boat trip to Klein Curaçao', 'Diving or Christoffel Park', 'Departure'],
    },
  },
  {
    slug: 'jamaica',
    place: { es: 'Jamaica', en: 'Jamaica' },
    region: 'caribbean',
    detail: { es: 'Ritmo y naturaleza', en: 'Rhythm & nature' },
    photo: '1537996194471-e657df975ab4',
    intro: {
      es: 'Cascadas, montañas de café y playas infinitas, todo al ritmo del reggae.',
      en: 'Waterfalls, coffee mountains and endless beaches, all to the rhythm of reggae.',
    },
    bestTime: { es: 'Diciembre a abril', en: 'December to April' },
    highlights: {
      es: ["Cascadas Dunn's River en Ocho Ríos", 'Seven Mile Beach en Negril', 'Café de las Blue Mountains', 'Música y cultura en Kingston'],
      en: ["Dunn's River Falls in Ocho Rios", 'Seven Mile Beach in Negril', 'Blue Mountains coffee', 'Music and culture in Kingston'],
    },
    itinerary: {
      es: ['Llegada a Montego Bay', "Ocho Ríos y cascadas Dunn's River", 'Día de playa en Negril', 'Atardecer en Rick’s Café', 'Regreso'],
      en: ['Arrival in Montego Bay', "Ocho Rios and Dunn's River Falls", 'Beach day in Negril', 'Sunset at Rick’s Café', 'Departure'],
    },
  },
  {
    slug: 'turquia',
    place: { es: 'Turquía', en: 'Türkiye' },
    region: 'med',
    detail: { es: 'Entre dos mundos', en: 'Between two worlds' },
    photo: '1524231757912-21f4fe3a7200',
    intro: {
      es: 'Donde Europa y Asia se encuentran: bazares, mezquitas, globos al amanecer y ruinas milenarias.',
      en: 'Where Europe meets Asia: bazaars, mosques, sunrise balloon rides and ancient ruins.',
    },
    bestTime: { es: 'Abril a junio y septiembre a octubre', en: 'April to June and September to October' },
    highlights: {
      es: ['Santa Sofía y el Gran Bazar de Estambul', 'Globos sobre Capadocia', 'Terrazas blancas de Pamukkale', 'Ruinas de Éfeso'],
      en: ['Hagia Sophia and the Grand Bazaar in Istanbul', 'Balloons over Cappadocia', 'White terraces of Pamukkale', 'Ruins of Ephesus'],
    },
    itinerary: {
      es: ['Llegada a Estambul y crucero por el Bósforo', 'Santa Sofía, Mezquita Azul y Gran Bazar', 'Vuelo a Capadocia y valles de roca', 'Globo al amanecer y ciudad subterránea', 'Pamukkale y Éfeso'],
      en: ['Arrival in Istanbul and a Bosphorus cruise', 'Hagia Sophia, Blue Mosque and Grand Bazaar', 'Flight to Cappadocia and its rock valleys', 'Sunrise balloon and underground city', 'Pamukkale and Ephesus'],
    },
  },
  {
    slug: 'argentina',
    place: { es: 'Argentina', en: 'Argentina' },
    region: 'south',
    detail: { es: 'Paisajes infinitos', en: 'Endless landscapes' },
    photo: '1589909202802-8f4aadce1849',
    intro: {
      es: 'Del tango de Buenos Aires a los glaciares de la Patagonia, con viñedos y cataratas en el camino.',
      en: 'From Buenos Aires tango to Patagonian glaciers, with vineyards and waterfalls along the way.',
    },
    bestTime: { es: 'Octubre a abril (ideal para la Patagonia)', en: 'October to April (best for Patagonia)' },
    highlights: {
      es: ['Barrios y tango de Buenos Aires', 'Cataratas del Iguazú', 'Glaciar Perito Moreno', 'Bodegas de Mendoza'],
      en: ['Buenos Aires neighbourhoods and tango', 'Iguazú Falls', 'Perito Moreno Glacier', 'Mendoza wineries'],
    },
    itinerary: {
      es: ['Llegada a Buenos Aires y San Telmo', 'La Boca, Recoleta y show de tango', 'Vuelo a Iguazú y cataratas', 'Vuelo a El Calafate', 'Glaciar Perito Moreno'],
      en: ['Arrival in Buenos Aires and San Telmo', 'La Boca, Recoleta and a tango show', 'Flight to Iguazú and the falls', 'Flight to El Calafate', 'Perito Moreno Glacier'],
    },
  },
  {
    slug: 'brasil',
    place: { es: 'Brasil', en: 'Brazil' },
    region: 'south',
    detail: { es: 'Energía tropical', en: 'Tropical energy' },
    photo: '1483729558449-99ef09a8c325',
    intro: {
      es: 'Un continente dentro de un país: playas míticas, selva, música y una energía que no se apaga.',
      en: 'A continent within a country: legendary beaches, rainforest, music and energy that never fades.',
    },
    bestTime: { es: 'Todo el año; verano de diciembre a marzo', en: 'All year; summer from December to March' },
    highlights: {
      es: ['Cristo Redentor y Pan de Azúcar', 'Playas de Copacabana e Ipanema', 'Centro histórico de Salvador de Bahía', 'Cataratas de Foz do Iguaçu'],
      en: ['Christ the Redeemer and Sugarloaf Mountain', 'Copacabana and Ipanema beaches', 'Historic centre of Salvador da Bahia', 'Foz do Iguaçu falls'],
    },
    itinerary: {
      es: ['Llegada a Río de Janeiro', 'Cristo Redentor y Pan de Azúcar', 'Playas y barrio de Santa Teresa', 'Vuelo a Salvador de Bahía', 'Pelourinho y cultura bahiana'],
      en: ['Arrival in Rio de Janeiro', 'Christ the Redeemer and Sugarloaf', 'Beaches and Santa Teresa', 'Flight to Salvador da Bahia', 'Pelourinho and Bahian culture'],
    },
  },
  {
    slug: 'peru',
    place: { es: 'Perú', en: 'Peru' },
    region: 'south',
    detail: { es: 'Historia viva', en: 'Living history' },
    photo: '1526392060635-9d6019884377',
    intro: {
      es: 'La ciudadela inca más famosa del mundo, valles sagrados y una de las mejores cocinas del planeta.',
      en: "The world's most famous Inca citadel, sacred valleys and one of the planet's best cuisines.",
    },
    bestTime: { es: 'Mayo a octubre (estación seca en los Andes)', en: 'May to October (dry season in the Andes)' },
    highlights: {
      es: ['Machu Picchu', 'Cusco y su centro histórico', 'Valle Sagrado de los Incas', 'Gastronomía de Lima'],
      en: ['Machu Picchu', 'Historic centre of Cusco', 'Sacred Valley of the Incas', 'Lima’s food scene'],
    },
    itinerary: {
      es: ['Llegada a Lima y cena en Miraflores', 'Vuelo a Cusco y aclimatación', 'Valle Sagrado: Pisac y Ollantaytambo', 'Tren a Machu Picchu', 'Cusco y regreso'],
      en: ['Arrival in Lima and dinner in Miraflores', 'Flight to Cusco and acclimatisation', 'Sacred Valley: Pisac and Ollantaytambo', 'Train to Machu Picchu', 'Cusco and departure'],
    },
  },
  {
    slug: 'chile',
    place: { es: 'Chile', en: 'Chile' },
    region: 'south',
    detail: { es: 'Desierto y glaciares', en: 'Desert & glaciers' },
    photo: '1530789253388-582c481c54b0',
    intro: {
      es: 'El desierto más árido del mundo, cielos estrellados y montañas de granito en el fin del mundo.',
      en: "The world's driest desert, starry skies and granite peaks at the end of the world.",
    },
    bestTime: { es: 'Octubre a abril para la Patagonia; Atacama todo el año', en: 'October to April for Patagonia; Atacama all year' },
    highlights: {
      es: ['Desierto de Atacama y Valle de la Luna', 'Parque Nacional Torres del Paine', 'Cerros coloridos de Valparaíso', 'Viñedos del Valle Central'],
      en: ['Atacama Desert and Moon Valley', 'Torres del Paine National Park', "Valparaíso's colourful hills", 'Central Valley vineyards'],
    },
    itinerary: {
      es: ['Llegada a Santiago', 'Valparaíso y viñedos', 'Vuelo a Calama y San Pedro de Atacama', 'Valle de la Luna y observación de estrellas', 'Lagunas altiplánicas y regreso'],
      en: ['Arrival in Santiago', 'Valparaíso and vineyards', 'Flight to Calama and San Pedro de Atacama', 'Moon Valley and stargazing', 'Altiplano lagoons and departure'],
    },
  },
  {
    slug: 'mexico',
    place: { es: 'México', en: 'Mexico' },
    region: 'north',
    detail: { es: 'Cultura y sabor', en: 'Culture & flavour' },
    photo: '1518105779142-d975f22f1b0a',
    intro: {
      es: 'Pirámides, cenotes, mercados llenos de color y una cocina que es Patrimonio de la Humanidad.',
      en: 'Pyramids, cenotes, colourful markets and a cuisine recognised as Intangible Cultural Heritage.',
    },
    bestTime: { es: 'Noviembre a abril', en: 'November to April' },
    highlights: {
      es: ['Ciudad de México y Teotihuacán', 'Chichén Itzá', 'Cenotes y playas de Tulum', 'Cultura y gastronomía de Oaxaca'],
      en: ['Mexico City and Teotihuacán', 'Chichén Itzá', 'Cenotes and beaches of Tulum', 'Oaxacan culture and food'],
    },
    itinerary: {
      es: ['Llegada a Ciudad de México', 'Centro Histórico y Coyoacán', 'Pirámides de Teotihuacán', 'Vuelo a Cancún y Tulum', 'Chichén Itzá y cenotes'],
      en: ['Arrival in Mexico City', 'Historic Centre and Coyoacán', 'Teotihuacán pyramids', 'Flight to Cancún and Tulum', 'Chichén Itzá and cenotes'],
    },
  },
  {
    slug: 'estados-unidos',
    place: { es: 'Estados Unidos', en: 'United States' },
    region: 'north',
    detail: { es: 'Ciudades y naturaleza', en: 'Cities & nature' },
    photo: '1501594907352-04cda38ebc29',
    intro: {
      es: 'Ciudades icónicas, parques temáticos y parques nacionales gigantes: un viaje distinto para cada viajero.',
      en: 'Iconic cities, theme parks and vast national parks: a different trip for every traveller.',
    },
    bestTime: { es: 'Primavera y otoño (abril–junio, septiembre–noviembre)', en: 'Spring and autumn (April–June, September–November)' },
    highlights: {
      es: ['Nueva York', 'Parques temáticos de Orlando', 'Playas y arte de Miami', 'Gran Cañón y costa oeste'],
      en: ['New York City', 'Orlando theme parks', 'Miami beaches and art', 'Grand Canyon and the West Coast'],
    },
    itinerary: {
      es: ['Llegada a Nueva York', 'Manhattan, Central Park y Times Square', 'Museos y Brooklyn', 'Vuelo a Orlando', 'Parques temáticos'],
      en: ['Arrival in New York', 'Manhattan, Central Park and Times Square', 'Museums and Brooklyn', 'Flight to Orlando', 'Theme parks'],
    },
  },
]

export const findDestination = (slug: string) => destinations.find((d) => d.slug === slug)
