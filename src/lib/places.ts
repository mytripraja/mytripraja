export type PlaceKind = 'popular' | 'devotional' | 'international'

export type Place = {
  slug: string
  city: string
  name: string
  region: string
  description: string
  bestTime: string
  annualHighlight: string
  visitingHours: string
  highlights: string[]
  imageClass: string
  kind: PlaceKind
}

type PlaceSeed = [
  city: string,
  name: string,
  region: string,
  bestTime: string,
  annualHighlight: string,
  visitingHours: string,
]

const popularImages = ['pos-goa destination-bg', 'pos-kerala destination-bg', 'pos-ooty destination-bg', 'pos-manali destination-bg', 'pos-jaipur destination-bg', 'pos-andaman destination-bg', 'more-udaipur more-destination-bg', 'more-hampi more-destination-bg', 'more-ladakh more-destination-bg']
const devotionalImages = ['dev-madurai devotional-bg', 'dev-varanasi devotional-bg', 'dev-amritsar devotional-bg', 'dev-rameswaram devotional-bg', 'dev-tirupati devotional-bg', 'dev-kedarnath devotional-bg', 'more-ayodhya more-destination-bg', 'more-puri more-destination-bg', 'more-vaishno more-destination-bg']
const internationalImages = ['intl-0 international-image', 'intl-1 international-image', 'intl-2 international-image', 'intl-3 international-image', 'intl-4 international-image', 'intl-5 international-image']

const slugify = (value: string) =>
  value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function buildPlaces(kind: PlaceKind, seeds: PlaceSeed[], images: string[]): Place[] {
  return seeds.map(([city, name, region, bestTime, annualHighlight, visitingHours], index) => ({
    slug: slugify(city),
    city,
    name,
    region,
    bestTime,
    annualHighlight,
    visitingHours,
    imageClass: images[index % images.length],
    kind,
    description: kind === 'devotional'
      ? `${name} is a meaningful pilgrimage centred on local tradition, respectful planning, family comfort, and the cultural character of ${region}.`
      : kind === 'international'
        ? `${city} brings together signature sights, local neighbourhoods, food, culture, and memorable experiences for a well-paced international holiday.`
        : `${city} combines the character of ${region} with local food, landmark experiences, relaxed discovery, and routes suited to different travel styles.`,
    highlights: kind === 'devotional'
      ? ['Sacred traditions', 'Local guidance', 'Family-friendly planning', 'Cultural heritage']
      : kind === 'international'
        ? ['Iconic landmarks', 'Local cuisine', 'Neighbourhood experiences', 'Day-trip options']
        : ['Local flavours', 'Signature sights', 'Flexible itineraries', 'Comfortable stays'],
  }))
}

const popularSeeds: PlaceSeed[] = [
  ['Goa', 'Beaches & Old Goa', 'West India', 'November to February', 'Goa Carnival · February', 'Beaches are open daily; heritage sites usually 9 AM–5 PM'],
  ['Kerala', 'Backwaters & Hills', 'South India', 'September to March', 'Onam · August/September', 'Backwater cruises generally 8 AM–6 PM'],
  ['Ooty', 'The Nilgiri Hills', 'Tamil Nadu', 'October to June', 'Summer Festival · May', 'Gardens and railway attractions usually 9 AM–6 PM'],
  ['Manali', 'Himalayan Valley', 'Himachal Pradesh', 'March to June; December to February for snow', 'Winter Carnival · January', 'Outdoor attractions are best visited 8 AM–5 PM'],
  ['Jaipur', 'The Pink City', 'Rajasthan', 'October to March', 'Jaipur Literature Festival · January', 'Major forts generally 9 AM–5 PM'],
  ['Andaman', 'Island Escape', 'Bay of Bengal', 'October to May', 'Island Tourism Festival · December/January', 'Boat services typically operate 6 AM–4 PM'],
  ['Udaipur', 'Lakes & Palaces', 'Rajasthan', 'October to March', 'Mewar Festival · March/April', 'Palaces generally 9:30 AM–5:30 PM'],
  ['Hampi', 'Stone & Stories', 'Karnataka', 'October to February', 'Hampi Utsav · dates vary', 'Monuments are generally accessible sunrise–sunset'],
  ['Leh–Ladakh', 'The High Himalaya', 'Ladakh', 'May to September', 'Hemis Festival · June/July', 'Monasteries usually 7 AM–6 PM; acclimatise first'],
  ['Mysuru', 'Royal Heritage', 'Karnataka', 'October to February', 'Mysuru Dasara · September/October', 'Mysore Palace generally 10 AM–5:30 PM'],
  ['Pondicherry', 'French Quarter & Coast', 'Puducherry', 'October to March', 'Bastille Day celebrations · July', 'Promenade access all day; museums usually 10 AM–5 PM'],
  ['Kochi', 'Harbour & Heritage', 'Kerala', 'October to March', 'Kochi-Muziris Biennale · seasonal', 'Heritage attractions generally 9 AM–5 PM'],
  ['Munnar', 'Tea Country', 'Kerala', 'September to May', 'Neelakurinji bloom · periodic', 'Tea museums and parks usually 8 AM–5 PM'],
  ['Kodaikanal', 'Lake & Forest', 'Tamil Nadu', 'October to June', 'Summer Festival · May', 'Viewpoints are best from 7 AM–5 PM'],
  ['Coorg', 'Coffee Hills', 'Karnataka', 'October to March', 'Kailpodh Festival · August/September', 'Plantation visits usually 8 AM–5 PM'],
  ['Gokarna', 'Clifftop Beaches', 'Karnataka', 'October to March', 'Mahashivaratri · February/March', 'Beach walks are best at sunrise and before sunset'],
  ['Rishikesh', 'Yoga & River Adventure', 'Uttarakhand', 'February to May; September to November', 'International Yoga Festival · March', 'River activities usually 7 AM–4 PM'],
  ['Darjeeling', 'Tea & Toy Train', 'West Bengal', 'March to May; October to December', 'Darjeeling Carnival · November', 'Attractions generally 8 AM–5 PM'],
  ['Gangtok', 'Himalayan Capital', 'Sikkim', 'March to June; October to December', 'Losar · February/March', 'Monasteries usually 8 AM–5 PM'],
  ['Shillong', 'Waterfalls & Music', 'Meghalaya', 'September to May', 'Shillong Autumn Festival · November', 'Nature sites are best visited 8 AM–4 PM'],
  ['Kaziranga', 'One-horned Rhino Country', 'Assam', 'November to April', 'Rongali Bihu · April', 'Safari slots are at dawn and mid-afternoon'],
  ['Ziro', 'Valley of Music', 'Arunachal Pradesh', 'March to May; September to November', 'Ziro Music Festival · September', 'Valley travel is best during daylight'],
  ['Khajuraho', 'Temple Architecture', 'Madhya Pradesh', 'October to March', 'Khajuraho Dance Festival · February', 'Temple groups generally sunrise–sunset'],
  ['Varanasi', 'Ghats & Living Heritage', 'Uttar Pradesh', 'October to March', 'Dev Deepawali · November', 'Ghats are open all day; aarti around sunset'],
  ['Agra', 'The Taj & Mughal Legacy', 'Uttar Pradesh', 'October to March', 'Taj Mahotsav · February', 'Taj Mahal sunrise–sunset; closed Fridays'],
  ['Lucknow', 'Nawabi Culture', 'Uttar Pradesh', 'October to March', 'Lucknow Mahotsav · dates vary', 'Monuments generally 9 AM–5 PM'],
  ['Jaisalmer', 'Golden Desert City', 'Rajasthan', 'October to March', 'Desert Festival · February', 'Fort and havelis generally 9 AM–6 PM'],
  ['Jodhpur', 'The Blue City', 'Rajasthan', 'October to March', 'Rajasthan International Folk Festival · October', 'Mehrangarh Fort usually 9 AM–5 PM'],
  ['Ranthambore', 'Wildlife & Fort', 'Rajasthan', 'October to June', 'Best tiger sightings · March to May', 'Safaris run in morning and afternoon shifts'],
  ['Kutch', 'White Rann', 'Gujarat', 'November to February', 'Rann Utsav · November–February', 'Sunrise through evening; permits may apply'],
  ['Ahmedabad', 'Heritage & Design', 'Gujarat', 'November to February', 'International Kite Festival · January', 'Museums and heritage sites usually 10 AM–6 PM'],
  ['Mumbai', 'Maximum City', 'Maharashtra', 'November to February', 'Kala Ghoda Arts Festival · February', 'Waterfronts all day; museums usually 10 AM–6 PM'],
  ['Mahabaleshwar', 'Western Ghats Retreat', 'Maharashtra', 'October to June', 'Strawberry Festival · March/April', 'Viewpoints are best 7 AM–6 PM'],
  ['Alleppey', 'Backwater Life', 'Kerala', 'October to March', 'Nehru Trophy Boat Race · August', 'Houseboats commonly cruise noon–5 PM'],
  ['Lakshadweep', 'Coral Islands', 'Arabian Sea', 'October to May', 'Marine season · October–May', 'Water activities generally 8 AM–4 PM'],
  ['Sundarbans', 'Mangrove Wilderness', 'West Bengal', 'November to February', 'Bonbibi festival · January', 'Boat safaris operate during daylight'],
  ['Konark', 'Sun Temple Coast', 'Odisha', 'October to February', 'Konark Dance Festival · December', 'Sun Temple usually 6 AM–8 PM'],
  ['Mahabalipuram', 'Shore Temples', 'Tamil Nadu', 'November to February', 'Indian Dance Festival · December/January', 'Monuments generally 6 AM–6 PM'],
  ['Wayanad', 'Forest & Spice Country', 'Kerala', 'October to May', 'Monsoon experiences · June–September', 'Nature sites usually 8 AM–5 PM'],
  ['Spiti Valley', 'Cold Desert Roads', 'Himachal Pradesh', 'June to September', 'Ladarcha Fair · August', 'Travel only in daylight; road status varies'],
]

const devotionalSeeds: PlaceSeed[] = [
  ['Madurai', 'Meenakshi Amman Temple', 'Tamil Nadu', 'October to March', 'Chithirai Festival · April/May', 'Usually 5 AM–12:30 PM and 4–10 PM'],
  ['Varanasi', 'Kashi Vishwanath & Ganga Ghats', 'Uttar Pradesh', 'October to March', 'Dev Deepawali · November', 'Temple timings vary; Ganga aarti is around sunset'],
  ['Amritsar', 'Sri Harmandir Sahib', 'Punjab', 'October to March', 'Guru Nanak Gurpurab · November', 'Open daily from before dawn until late evening'],
  ['Rameswaram', 'Ramanathaswamy Temple', 'Tamil Nadu', 'October to April', 'Maha Shivaratri · February/March', 'Usually 5 AM–1 PM and 3–9 PM'],
  ['Tirupati', 'Sri Venkateswara Temple', 'Andhra Pradesh', 'September to March', 'Brahmotsavam · September/October', 'Darshan operates daily; booked slots strongly advised'],
  ['Kedarnath', 'Kedarnath Dham', 'Uttarakhand', 'May to June; September to October', 'Opening day · April/May', 'Seasonal, generally 4 AM–9 PM with breaks'],
  ['Ayodhya', 'Shri Ram Mandir', 'Uttar Pradesh', 'October to March', 'Ram Navami · March/April', 'Darshan generally morning to night with scheduled breaks'],
  ['Puri', 'Jagannath Temple', 'Odisha', 'October to February', 'Rath Yatra · June/July', 'Generally 5 AM–11 PM with ritual closures'],
  ['Vaishno Devi', 'Mata Vaishno Devi Bhawan', 'Jammu & Kashmir', 'March to June; September to November', 'Navratri · March/April and September/October', 'Yatra operates around the clock; registration required'],
  ['Haridwar', 'Har Ki Pauri', 'Uttarakhand', 'October to April', 'Kumbh/Ardh Kumbh · scheduled cycle', 'Ghats open all day; aarti around sunrise and sunset'],
  ['Badrinath', 'Badrinath Dham', 'Uttarakhand', 'May to June; September to October', 'Opening day · April/May', 'Seasonal, generally 4:30 AM–9 PM with breaks'],
  ['Dwarka', 'Dwarkadhish Temple', 'Gujarat', 'October to March', 'Janmashtami · August/September', 'Usually 6:30 AM–1 PM and 5–9:30 PM'],
  ['Somnath', 'Somnath Jyotirlinga', 'Gujarat', 'October to March', 'Maha Shivaratri · February/March', 'Generally 6 AM–10 PM'],
  ['Shirdi', 'Sai Baba Samadhi Mandir', 'Maharashtra', 'October to March', 'Ram Navami · March/April', 'Generally 4 AM–11 PM'],
  ['Nashik', 'Trimbakeshwar Jyotirlinga', 'Maharashtra', 'October to March', 'Kumbh Mela · scheduled cycle', 'Usually 5:30 AM–9 PM'],
  ['Ujjain', 'Mahakaleshwar Jyotirlinga', 'Madhya Pradesh', 'October to March', 'Maha Shivaratri · February/March', 'Generally 3 AM–11 PM; Bhasma Aarti pre-booking required'],
  ['Omkareshwar', 'Omkareshwar Jyotirlinga', 'Madhya Pradesh', 'October to March', 'Maha Shivaratri · February/March', 'Generally 5 AM–9:30 PM'],
  ['Srisailam', 'Mallikarjuna Temple', 'Andhra Pradesh', 'October to March', 'Maha Shivaratri Brahmotsavam · February/March', 'Usually 4:30 AM–10 PM with breaks'],
  ['Kanchipuram', 'Temple City', 'Tamil Nadu', 'November to February', 'Panguni Uthiram · March/April', 'Most temples open morning and 4–8 PM'],
  ['Chidambaram', 'Nataraja Temple', 'Tamil Nadu', 'November to February', 'Natyanjali · February/March', 'Usually 6 AM–12 PM and 5–10 PM'],
  ['Thanjavur', 'Brihadeeswarar Temple', 'Tamil Nadu', 'November to February', 'Natyanjali · February/March', 'Generally 6 AM–12:30 PM and 4–8:30 PM'],
  ['Palani', 'Dhandayuthapani Temple', 'Tamil Nadu', 'October to March', 'Thaipusam · January/February', 'Generally 5:30 AM–9 PM'],
  ['Sabarimala', 'Ayyappa Temple', 'Kerala', 'Mandala season: November to January', 'Makaravilakku · January', 'Seasonal opening; official virtual queue advised'],
  ['Guruvayur', 'Sri Krishna Temple', 'Kerala', 'October to March', 'Guruvayur Ekadasi · November/December', 'Generally 3 AM–9:15 PM with ritual breaks'],
  ['Udupi', 'Sri Krishna Matha', 'Karnataka', 'October to March', 'Paryaya Festival · January (biennial)', 'Generally 5 AM–9:30 PM'],
  ['Sringeri', 'Sharada Peetham', 'Karnataka', 'October to March', 'Navratri · September/October', 'Usually 6 AM–2 PM and 4–9 PM'],
  ['Dharmasthala', 'Manjunatha Temple', 'Karnataka', 'October to March', 'Laksha Deepotsava · November/December', 'Generally 6:30 AM–2 PM and 5–8:30 PM'],
  ['Bodh Gaya', 'Mahabodhi Temple', 'Bihar', 'October to March', 'Buddha Jayanti · April/May', 'Generally 5 AM–9 PM'],
  ['Sarnath', 'Dhamek Stupa', 'Uttar Pradesh', 'October to March', 'Buddha Purnima · April/May', 'Archaeological site usually sunrise–sunset'],
  ['Kushinagar', 'Mahaparinirvana Temple', 'Uttar Pradesh', 'October to March', 'Buddha Purnima · April/May', 'Generally sunrise–sunset'],
  ['Ajmer', 'Ajmer Sharif Dargah', 'Rajasthan', 'October to March', 'Urs Festival · Rajab', 'Open daily; timings vary by prayer schedule'],
  ['Velankanni', 'Basilica of Our Lady of Good Health', 'Tamil Nadu', 'October to March', 'Annual Feast · 29 August–8 September', 'Masses and access from early morning to evening'],
  ['Hemkund Sahib', 'High-altitude Sikh Pilgrimage', 'Uttarakhand', 'June to September', 'Opening season · May/June', 'Seasonal daylight pilgrimage only'],
  ['Kamakhya', 'Kamakhya Temple', 'Assam', 'October to April', 'Ambubachi Mela · June', 'Usually 5:30 AM–10 PM with afternoon break'],
  ['Mahabalipuram', 'Shore Temple Heritage', 'Tamil Nadu', 'November to February', 'Dance Festival · December/January', 'Monument complex generally 6 AM–6 PM'],
  ['Belur', 'Chennakeshava Temple', 'Karnataka', 'October to March', 'Vaikunta Ekadashi · December/January', 'Generally 7:30 AM–7:30 PM with breaks'],
]

const internationalSeeds: PlaceSeed[] = [
  ['Dubai', 'Future City & Desert', 'United Arab Emirates', 'November to March', 'Dubai Shopping Festival · December/January', 'Major attractions typically 10 AM–10 PM'],
  ['Singapore', 'Garden City', 'Singapore', 'February to April', 'Chinese New Year · January/February', 'Major attractions typically 9 AM–10 PM'],
  ['Bali', 'Temples & Tropical Calm', 'Indonesia', 'April to October', 'Nyepi · March', 'Temples generally 8 AM–6 PM'],
  ['Bangkok', 'Markets & Grand Palaces', 'Thailand', 'November to February', 'Songkran · 13–15 April', 'Grand Palace usually 8:30 AM–3:30 PM'],
  ['Maldives', 'Indian Ocean Islands', 'Maldives', 'November to April', 'Manta season · May–November', 'Resort activities vary; daylight for water excursions'],
  ['Paris', 'Art, Fashion & Cafés', 'France', 'April to June; September to October', 'Bastille Day · 14 July', 'Museums usually 9 AM–6 PM; many close one weekday'],
  ['London', 'Royal Heritage & Culture', 'United Kingdom', 'May to September', 'Trooping the Colour · June', 'Museums usually 10 AM–5:30 PM'],
  ['Rome', 'The Eternal City', 'Italy', 'April to June; September to October', 'Easter week · March/April', 'Major sites usually 9 AM–7 PM'],
  ['Zurich', 'Lakeside Switzerland', 'Switzerland', 'June to September; December for winter', 'Street Parade · August', 'Museums generally 10 AM–5 PM'],
  ['Istanbul', 'Where Continents Meet', 'Türkiye', 'April to May; September to October', 'Tulip Festival · April', 'Mosques and palaces generally 9 AM–6 PM'],
  ['Tokyo', 'Tradition & Tomorrow', 'Japan', 'March to May; October to November', 'Cherry blossom season · late March/April', 'Attractions usually 9 AM–6 PM'],
  ['Kyoto', 'Temples & Gardens', 'Japan', 'March to May; October to November', 'Gion Matsuri · July', 'Temples generally 8 AM–5 PM'],
  ['Seoul', 'Palaces & Pop Culture', 'South Korea', 'April to May; September to November', 'Cherry blossoms · April', 'Palaces usually 9 AM–6 PM; many close Mondays/Tuesdays'],
  ['Hong Kong', 'Harbour & Hills', 'Hong Kong', 'October to December', 'Lunar New Year · January/February', 'Major attractions generally 10 AM–9 PM'],
  ['Kuala Lumpur', 'Skyline & Street Food', 'Malaysia', 'May to July; December to February', 'Hari Raya · dates vary', 'Major attractions typically 9 AM–10 PM'],
  ['Phuket', 'Andaman Beaches', 'Thailand', 'November to April', 'Vegetarian Festival · September/October', 'Boat trips usually 7 AM–5 PM'],
  ['Hanoi', 'Old Quarter & Lakes', 'Vietnam', 'October to April', 'Tết · January/February', 'Museums usually 8 AM–5 PM with midday breaks'],
  ['Ho Chi Minh City', 'Markets & Modern Energy', 'Vietnam', 'December to April', 'Tết · January/February', 'Museums usually 8 AM–5 PM'],
  ['Siem Reap', 'Angkor Temples', 'Cambodia', 'November to February', 'Khmer New Year · April', 'Angkor Archaeological Park generally 5 AM–7 PM'],
  ['Kathmandu', 'Himalayan Heritage', 'Nepal', 'March to May; September to November', 'Dashain · September/October', 'Heritage sites generally sunrise–sunset'],
  ['Pokhara', 'Lakes & Annapurna Views', 'Nepal', 'March to May; September to November', 'Tihar · October/November', 'Outdoor activities begin around sunrise'],
  ['Colombo', 'Coastal Capital', 'Sri Lanka', 'December to March', 'Vesak · May', 'Museums generally 9 AM–5 PM'],
  ['Kandy', 'Sacred Hills', 'Sri Lanka', 'December to April', 'Esala Perahera · July/August', 'Temple of the Tooth generally 5:30 AM–8 PM'],
  ['New York', 'The Five Boroughs', 'United States', 'April to June; September to November', 'Thanksgiving Parade · November', 'Major attractions generally 9 AM–10 PM'],
  ['San Francisco', 'Bay, Bridges & Neighbourhoods', 'United States', 'September to November', 'Chinese New Year Parade · February', 'Attractions generally 9 AM–6 PM'],
  ['Los Angeles', 'Cinema & Pacific Coast', 'United States', 'March to May; September to November', 'Academy Awards season · February/March', 'Attractions generally 9 AM–8 PM'],
  ['Toronto', 'Waterfront & World Culture', 'Canada', 'May to October', 'Toronto International Film Festival · September', 'Attractions usually 9 AM–7 PM'],
  ['Vancouver', 'Mountains by the Sea', 'Canada', 'May to September', 'Celebration of Light · July/August', 'Parks daylight hours; attractions 9 AM–6 PM'],
  ['Sydney', 'Harbour City', 'Australia', 'September to November; March to May', 'Vivid Sydney · May/June', 'Major attractions generally 9 AM–8 PM'],
  ['Melbourne', 'Laneways & Culture', 'Australia', 'March to May; September to November', 'Australian Open · January', 'Museums generally 10 AM–5 PM'],
  ['Auckland', 'Harbour & Volcanoes', 'New Zealand', 'December to March', 'Matariki · June/July', 'Outdoor attractions best during daylight'],
  ['Queenstown', 'Alpine Adventure', 'New Zealand', 'December to February; June to August', 'Winter Festival · June', 'Adventure activities usually 8 AM–5 PM'],
  ['Cairo', 'Pyramids & Nile', 'Egypt', 'October to April', 'Ramadan evenings · dates vary', 'Pyramid complex generally 7 AM–5 PM'],
  ['Cape Town', 'Mountain & Ocean', 'South Africa', 'November to March', 'Cape Town Carnival · March', 'Table Mountain hours depend on weather'],
  ['Nairobi', 'City & Safari Gateway', 'Kenya', 'June to October; January to February', 'Great Migration · July–October', 'Park gates generally 6 AM–6 PM'],
  ['Mauritius', 'Lagoon Island', 'Mauritius', 'May to December', 'Festival Kreol · November/December', 'Water activities generally 8 AM–5 PM'],
  ['Seychelles', 'Granite Islands', 'Seychelles', 'April to May; October to November', 'Creole Festival · October', 'Nature reserves generally 8 AM–5 PM'],
  ['Athens', 'Classical Greece', 'Greece', 'April to June; September to October', 'Athens Epidaurus Festival · summer', 'Acropolis hours vary seasonally, opening around 8 AM'],
  ['Santorini', 'Caldera Sunsets', 'Greece', 'April to June; September to October', 'Orthodox Easter · March/April', 'Outdoor sites daylight hours'],
  ['Barcelona', 'Gaudí & Mediterranean Life', 'Spain', 'April to June; September to October', 'La Mercè · September', 'Major attractions generally 9 AM–8 PM'],
  ['Madrid', 'Art & Grand Boulevards', 'Spain', 'March to May; September to November', 'San Isidro · May', 'Museums generally 10 AM–8 PM'],
  ['Lisbon', 'Hills, Tiles & Atlantic Light', 'Portugal', 'March to May; September to October', 'Santo António Festival · June', 'Monuments generally 10 AM–6 PM'],
  ['Amsterdam', 'Canals & Masters', 'Netherlands', 'April to May; September', 'King’s Day · 27 April', 'Museums generally 9 AM–5 PM'],
  ['Prague', 'Old Town & Castles', 'Czech Republic', 'April to June; September to October', 'Prague Spring · May/June', 'Castle complex generally 9 AM–5 PM'],
  ['Vienna', 'Imperial Music City', 'Austria', 'April to June; September to December', 'Christmas markets · November/December', 'Museums and palaces generally 9 AM–6 PM'],
  ['Budapest', 'Danube & Thermal Baths', 'Hungary', 'March to May; September to November', 'Sziget Festival · August', 'Baths generally 7 AM–8 PM'],
  ['Reykjavík', 'Northern Lights Gateway', 'Iceland', 'June to August; September to March for aurora', 'Winter Lights Festival · February', 'Tour times vary with daylight and weather'],
  ['Moscow', 'Grand Capital', 'Russia', 'May to September', 'Victory Day · 9 May', 'Museums generally 10 AM–6 PM; check current travel advice'],
]

export const popularPlaces = buildPlaces('popular', popularSeeds, popularImages)
export const devotionalPlaces = buildPlaces('devotional', devotionalSeeds, devotionalImages)
export const internationalPlaces = buildPlaces('international', internationalSeeds, internationalImages)
export const allPlaces = [...popularPlaces, ...devotionalPlaces, ...internationalPlaces]

export function getPlaces(kind: PlaceKind) {
  return kind === 'popular' ? popularPlaces : kind === 'devotional' ? devotionalPlaces : internationalPlaces
}

export function getPlace(kind: PlaceKind, slug: string) {
  return getPlaces(kind).find((place) => place.slug === slug)
}
