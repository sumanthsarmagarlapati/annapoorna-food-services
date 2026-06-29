/*
  Annapoorna — SEED DATA (exact content from the approved designs)
  ----------------------------------------------------------------
  This is the SAME data used in the high-fidelity designs. Use it verbatim as the
  initial dataset for the React UI and as fixtures for MSW mocks. When the Django
  backend is ready, the API should return this shape; UI stays unchanged.

  Weights are always [250g, 500g, 1kg] -> prices[0..2]. Currency is INR (₹).
  vegType: 'veg' | 'nonveg'. Money values are numbers (no formatting).
*/

// ----- STORE: VEG CATALOG -----
export const products = [
  { name: 'Mango Avakaya',   sub: 'Andhra cut-mango pickle',        cat: 'Pickles',  prices: [180,320,580], rating: 4.8, reviews: 212, badge: 'Bestseller', vegType: 'veg' },
  { name: 'Gongura Pachadi', sub: 'Sorrel-leaf pickle',             cat: 'Pickles',  prices: [170,300,540], rating: 4.9, reviews: 188, badge: 'Bestseller', vegType: 'veg' },
  { name: 'Boondi Laddu',    sub: 'Ghee-roasted · festival favourite', cat: 'Sweets', prices: [220,420,800], rating: 4.9, reviews: 96,  badge: '',           vegType: 'veg' },
  { name: 'Sunnundalu',      sub: 'Urad-dal & ghee laddu',          cat: 'Sweets',   prices: [260,500,950], rating: 4.7, reviews: 74,  badge: 'New',        vegType: 'veg' },
  { name: 'Karam Podi',      sub: 'Idli-dosa spice powder',         cat: 'Podulu',   prices: [120,210,380], rating: 4.7, reviews: 154, badge: '',           vegType: 'veg' },
  { name: 'Kandi Podi',      sub: 'Toor-dal spice powder',          cat: 'Podulu',   prices: [130,230,420], rating: 4.6, reviews: 88,  badge: '',           vegType: 'veg' },
  { name: 'Chekkalu',        sub: 'Crispy rice crackers',           cat: 'Karam',    prices: [150,280,520], rating: 4.6, reviews: 64,  badge: 'New',        vegType: 'veg' },
  { name: 'Ariselu',         sub: 'Jaggery-rice festive sweet',     cat: 'Sweets',   prices: [280,540,1020],rating: 4.8, reviews: 52,  badge: '',           vegType: 'veg' },
  { name: 'Tomato Pachadi',  sub: 'Tangy tomato pickle',            cat: 'Pickles',  prices: [150,270,490], rating: 4.5, reviews: 71,  badge: '',           vegType: 'veg' },
  { name: 'Minapa Vadiyalu', sub: 'Sun-dried urad fryums',          cat: 'Vadiyalu', prices: [110,200,360], rating: 4.6, reviews: 43,  badge: '',           vegType: 'veg' },
  { name: 'Red Chilli Karam',sub: 'Korivikaram · extra spicy',      cat: 'Pickles',  prices: [160,290,520], rating: 4.7, reviews: 119, badge: '',           vegType: 'veg' },
  { name: 'Mysore Pak',      sub: 'Soft ghee mysore pak',           cat: 'Sweets',   prices: [240,460,880], rating: 4.8, reviews: 67,  badge: 'New',        vegType: 'veg' },
]

export const categories = [
  { name: 'Pickles',      count: '24 items',  icon: 'ph ph-jar',           bg: '#F3E2DF', fg: '#7A1F2B' },
  { name: 'Sweets',       count: '18 items',  icon: 'ph ph-cookie',        bg: '#F7ECD2', fg: '#C8902A' },
  { name: 'Karam / Hot',  count: '12 items',  icon: 'ph ph-fire-simple',   bg: '#F3E2DF', fg: '#C0463A' },
  { name: 'Karam Podulu', count: '15 items',  icon: 'ph ph-bowl-food',     bg: '#F7ECD2', fg: '#C8902A' },
  { name: 'Vadiyalu',     count: '9 items',   icon: 'ph ph-circles-three', bg: '#EAF0E4', fg: '#2F5A3A' },
  { name: 'Gift Boxes',   count: '8 hampers', icon: 'ph ph-gift',          bg: '#F3E2DF', fg: '#7A1F2B' },
]

// ----- STORE: NON-VEG CATALOG -----
export const productsNonVeg = [
  { name: 'Chicken Avakaya',         sub: 'Andhra-style chicken pickle',     cat: 'Chicken', prices: [260,490,920],  rating: 4.8, reviews: 142, badge: 'Bestseller', vegType: 'nonveg' },
  { name: 'Mutton Pickle',           sub: 'Slow-cooked mutton in spices',    cat: 'Mutton',  prices: [340,650,1240], rating: 4.9, reviews: 98,  badge: 'Bestseller', vegType: 'nonveg' },
  { name: 'Royyala (Prawn) Pickle',  sub: 'Coastal prawn pickle',            cat: 'Seafood', prices: [320,600,1150], rating: 4.8, reviews: 76,  badge: '',           vegType: 'nonveg' },
  { name: 'Chepa (Fish) Pickle',     sub: 'Boneless fish pickle',            cat: 'Seafood', prices: [300,560,1080], rating: 4.7, reviews: 54,  badge: 'New',        vegType: 'nonveg' },
  { name: 'Natukodi Pickle',         sub: 'Country-chicken pickle',          cat: 'Chicken', prices: [300,580,1100], rating: 4.9, reviews: 61,  badge: '',           vegType: 'nonveg' },
  { name: 'Boneless Chicken Pickle', sub: 'Tender boneless cuts',            cat: 'Chicken', prices: [290,540,1020], rating: 4.7, reviews: 88,  badge: '',           vegType: 'nonveg' },
  { name: 'Gongura Mutton',          sub: 'Mutton in sorrel-leaf masala',    cat: 'Mutton',  prices: [360,690,1320], rating: 4.8, reviews: 45,  badge: 'New',        vegType: 'nonveg' },
  { name: 'Prawn Karam Podi',        sub: 'Dried-prawn spice powder',        cat: 'Seafood', prices: [180,330,610],  rating: 4.6, reviews: 39,  badge: '',           vegType: 'nonveg' },
]

export const categoriesNonVeg = [
  { name: 'Chicken',      count: '9 items',   icon: 'ph ph-bird',      bg: '#F3E2DF', fg: '#C0463A' },
  { name: 'Mutton',       count: '6 items',   icon: 'ph ph-cow',       bg: '#F3E2DF', fg: '#7A1F2B' },
  { name: 'Seafood',      count: '7 items',   icon: 'ph ph-fish',      bg: '#EAF0E4', fg: '#2F5A3A' },
  { name: 'Egg Specials', count: '4 items',   icon: 'ph ph-egg',       bg: '#F7ECD2', fg: '#C8902A' },
  { name: 'Spice Podulu', count: '5 items',   icon: 'ph ph-bowl-food', bg: '#F7ECD2', fg: '#C8902A' },
  { name: 'Combos',       count: '5 hampers', icon: 'ph ph-package',   bg: '#F3E2DF', fg: '#C0463A' },
]

// ----- STORE: COMBOS / GIFT BOXES -----
export const combos = [
  { name: 'Sankranti Festival Box', sub: 'Ariselu · laddu · chekkalu · podi', price: 699, mrp: 860,  save: 19, tag: 'Festival', dark: true },
  { name: 'Andhra Pickle Trio',     sub: 'Avakaya · gongura · tomato',        price: 499, mrp: 590,  save: 15, tag: 'Combo' },
  { name: 'Sweet Tooth Hamper',     sub: 'Laddu · mysore pak · ariselu',      price: 899, mrp: 1050, save: 14, tag: 'Combo' },
  { name: 'Daily Podi Pack',        sub: 'Karam · kandi · kobbari podi',      price: 399, mrp: 470,  save: 15, tag: 'Value' },
]

// ----- STORE: TESTIMONIALS -----
export const testimonials = [
  { q: 'Tastes exactly like my grandmother’s avakaya. The oil, the spice — everything is right. Shipped to London in 5 days.', name: 'Padma R.', loc: 'London, UK', rating: 5 },
  { q: 'Ordered the Sankranti box for my parents in Hyderabad. They said it was fresher than what they buy locally.', name: 'Sandeep K.', loc: 'Bengaluru', rating: 5 },
  { q: 'Finally a brand that’s genuinely no-preservative. The sunnundalu are unreal. Reordering every month now.', name: 'Anitha M.', loc: 'New Jersey, USA', rating: 5 },
]

// ----- STORE: KITCHENS DIRECTORY (veg + nonveg) -----
export const kitchens = [
  { name: 'Annapoorna Home Kitchen', city: 'Hyderabad',     spec: 'Pickles · Sweets · Podulu',   rating: 4.9, years: '10 yrs', type: 'veg',    promoted: true,  tint: '#7A1F2B', quality: ['Own hygienic unit','Small fresh batches','No preservatives'] },
  { name: 'Amma’s Kitchen',          city: 'Vijayawada',    spec: 'Ghee sweets · Laddu',         rating: 4.8, years: '14 yrs', type: 'veg',    promoted: false, tint: '#C8902A', quality: ['Pure cow ghee','Family recipes','Made to order'] },
  { name: 'Sri Foods',               city: 'Guntur',        spec: 'Karam · Podulu · Snacks',     rating: 4.7, years: '8 yrs',  type: 'veg',    promoted: true,  tint: '#C0463A', quality: ['Stone-ground spice','Guntur chillies','FSSAI certified'] },
  { name: 'Coastal Andhra Kitchen',  city: 'Kakinada',      spec: 'Chicken · Mutton · Seafood',  rating: 4.8, years: '12 yrs', type: 'nonveg', promoted: true,  tint: '#C0463A', quality: ['FSSAI-certified unit','Same-day fresh cuts','No artificial colour'] },
  { name: 'Rayalaseema Spice Co.',   city: 'Kurnool',       spec: 'Country chicken · Egg',       rating: 4.7, years: '8 yrs',  type: 'nonveg', promoted: false, tint: '#7A1F2B', quality: ['Free-range natukodi','Stone-ground masala','Small batches'] },
  { name: 'Bay Seafoods',            city: 'Visakhapatnam', spec: 'Prawn · Fish',                rating: 4.8, years: '15 yrs', type: 'nonveg', promoted: false, tint: '#2A6B8A', quality: ['Boat-fresh catch','Deboned by hand','Cold-chain packed'] },
  { name: 'Godavari Grills',         city: 'Rajahmundry',   spec: 'Chicken · Mutton',            rating: 4.6, years: '6 yrs',  type: 'nonveg', promoted: true,  tint: '#C8902A', quality: ['Wood-fire roasted','Family recipe','Hygiene audited'] },
]

// ----- STORE: LIVE ORDER FEEDS -----
export const liveOrdersVeg = [
  { name: 'Padma R.',   city: 'London, UK',       item: 'Mango Avakaya · 1kg' },
  { name: 'Sandeep K.', city: 'Bengaluru',        item: 'Sankranti Festival Box' },
  { name: 'Anitha M.',  city: 'New Jersey, USA',  item: 'Sunnundalu · 500g' },
  { name: 'Ravi T.',    city: 'Hyderabad',        item: 'Gongura Pachadi · 500g' },
  { name: 'Meena S.',   city: 'Toronto, CA',      item: 'Boondi Laddu · 1kg' },
  { name: 'Kiran V.',   city: 'Dubai, UAE',       item: 'Andhra Pickle Trio' },
  { name: 'Lakshmi P.', city: 'Chennai',          item: 'Karam Podi · 250g' },
  { name: 'Arjun N.',   city: 'Sydney, AU',       item: 'Mysore Pak · 500g' },
]
export const liveOrdersNonVeg = [
  { name: 'Imran S.',  city: 'Dubai, UAE',      item: 'Chicken Avakaya · 1kg' },
  { name: 'Rekha P.',  city: 'Hyderabad',       item: 'Mutton Pickle · 500g' },
  { name: 'Joseph M.', city: 'Toronto, CA',     item: 'Royyala (Prawn) Pickle' },
  { name: 'Sai K.',    city: 'Vijayawada',      item: 'Natukodi Pickle · 500g' },
  { name: 'Fatima R.', city: 'Sharjah, UAE',    item: 'Chepa (Fish) Pickle' },
  { name: 'Naveen T.', city: 'Chennai',         item: 'Boneless Chicken Pickle' },
  { name: 'David L.',  city: 'London, UK',      item: 'Gongura Mutton · 1kg' },
]

// ----- STORE: HOMEPAGE STATS (count-up targets) -----
export const stats = { families: 12400, ordersDelivered: 86000, countries: 18, rating: 4.8 }

// ----- STORE: DEFAULT CARTS -----
export const seedCartVeg = [
  { key: 'Mango Avakaya-500g', name: 'Mango Avakaya', weight: '500g', price: 320, qty: 1 },
  { key: 'Boondi Laddu-250g',  name: 'Boondi Laddu',  weight: '250g', price: 220, qty: 1 },
]
export const seedCartNonVeg = [
  { key: 'Chicken Avakaya-500g', name: 'Chicken Avakaya', weight: '500g', price: 490, qty: 1 },
]

export const WEIGHTS = ['250g', '500g', '1kg']
export const FREE_SHIPPING_THRESHOLD = 999
export const FLAT_SHIPPING = 60
export const SANKRANTI = '2027-01-14' // countdown target
