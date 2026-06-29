/*
  Annapoorna — ADMIN / VENDOR SEED DATA (exact content from the approved designs)
  Use verbatim for the super-admin + vendor-portal UI and as MSW fixtures.
  Weights map to [250g,500g,1kg]. Money numeric (₹). vegType 'veg'|'nonveg'.
*/

// ----- OWNER PRODUCTS (catalog management) -----
export const adminProducts = [
  { id: 1, name: 'Mango Avakaya',   cat: 'Pickles',  sub: 'Andhra cut-mango pickle',  prices: [180,320,580], stock: 42, badge: 'Bestseller', status: true,  supplier: 'In-house kitchen',          vegType: 'veg' },
  { id: 2, name: 'Gongura Pachadi', cat: 'Pickles',  sub: 'Sorrel-leaf pickle',       prices: [170,300,540], stock: 6,  badge: 'Bestseller', status: true,  supplier: 'In-house kitchen',          vegType: 'veg' },
  { id: 3, name: 'Boondi Laddu',    cat: 'Sweets',   sub: 'Ghee-roasted laddu',       prices: [220,420,800], stock: 30, badge: 'None',       status: true,  supplier: 'Amma Unit-2 (Vijayawada)',  vegType: 'veg' },
  { id: 4, name: 'Sunnundalu',      cat: 'Sweets',   sub: 'Urad-dal & ghee laddu',    prices: [260,500,950], stock: 4,  badge: 'New',        status: true,  supplier: 'Amma Unit-2 (Vijayawada)',  vegType: 'veg' },
  { id: 5, name: 'Karam Podi',      cat: 'Podulu',   sub: 'Idli-dosa spice powder',   prices: [120,210,380], stock: 55, badge: 'None',       status: true,  supplier: 'Partner: Sri Foods',        vegType: 'veg' },
  { id: 6, name: 'Chekkalu',        cat: 'Karam',    sub: 'Crispy rice crackers',     prices: [150,280,520], stock: 18, badge: 'New',        status: true,  supplier: 'Partner: Sri Foods',        vegType: 'veg' },
  { id: 7, name: 'Ariselu',         cat: 'Sweets',   sub: 'Jaggery-rice festive sweet', prices: [280,540,1020], stock: 5, badge: 'None',     status: false, supplier: 'Partner: Godavari Pickles', vegType: 'veg' },
  { id: 8, name: 'Minapa Vadiyalu', cat: 'Vadiyalu', sub: 'Sun-dried urad fryums',    prices: [110,200,360], stock: 24, badge: 'None',       status: true,  supplier: 'Partner: Godavari Pickles', vegType: 'veg' },
]

export const supplierOptions = ['In-house kitchen', 'Amma Unit-2 (Vijayawada)', 'Partner: Sri Foods', 'Partner: Godavari Pickles']
export const tasteLabels = ['Extra spicy', 'Mild & tangy', 'No onion · no garlic', 'Sugar-free', 'Low oil', 'Limited batch']

// ----- VENDORS / KITCHENS (each manages own items; orders route here) -----
export const vendors = [
  { id: 1, name: 'Coastal Andhra Kitchen', cat: 'Chicken · Mutton · Seafood', email: 'orders@coastalandhra.in', notify: true,  pay: 'UPI · coastalandhra@okhdfc', bank: 'HDFC ••4421', commission: 18, sales: '48,200', payout: '39,524', status: true,  type: 'nonveg',
    items: [
      { id: 101, name: 'Chicken Avakaya',         cat: 'Chicken', prices: [260,490,920],  stock: 34, status: true },
      { id: 102, name: 'Mutton Pickle',           cat: 'Mutton',  prices: [340,650,1240], stock: 12, status: true },
      { id: 103, name: 'Royyala (Prawn) Pickle',  cat: 'Seafood', prices: [320,600,1150], stock: 8,  status: true },
      { id: 104, name: 'Gongura Mutton',          cat: 'Mutton',  prices: [360,690,1320], stock: 5,  status: true },
    ] },
  { id: 2, name: 'Rayalaseema Spice Co.', cat: 'Chicken · Egg', email: 'hello@rayalaseemaspice.in', notify: true, pay: 'UPI · rayalaseema@okaxis', bank: 'Axis ••8830', commission: 20, sales: '21,650', payout: '17,320', status: true, type: 'nonveg',
    items: [
      { id: 201, name: 'Natukodi Pickle',         cat: 'Chicken', prices: [300,580,1100], stock: 18, status: true },
      { id: 202, name: 'Boneless Chicken Pickle', cat: 'Chicken', prices: [290,540,1020], stock: 22, status: true },
      { id: 203, name: 'Egg Pickle',              cat: 'Egg',     prices: [160,300,560],  stock: 0,  status: false },
    ] },
  { id: 3, name: 'Bay Seafoods (Kakinada)', cat: 'Seafood', email: 'sales@bayseafoods.in', notify: false, pay: 'Bank transfer', bank: 'SBI ••1207', commission: 22, sales: '12,900', payout: '10,062', status: false, type: 'nonveg',
    items: [
      { id: 301, name: 'Chepa (Fish) Pickle', cat: 'Seafood', prices: [300,560,1080], stock: 6,  status: true },
      { id: 302, name: 'Prawn Karam Podi',    cat: 'Seafood', prices: [180,330,610],  stock: 14, status: true },
    ] },
  { id: 11, name: 'Annapoorna Home Kitchen', cat: 'Pickles · own unit', email: 'kitchen@annapoorna.in', notify: true, pay: 'In-house (own)', bank: 'HDFC ••0001', commission: 0, sales: '82,400', payout: '82,400', status: true, type: 'veg',
    items: [
      { id: 1101, name: 'Mango Avakaya',    cat: 'Pickles', prices: [180,320,580], stock: 42, status: true },
      { id: 1102, name: 'Gongura Pachadi',  cat: 'Pickles', prices: [170,300,540], stock: 6,  status: true },
      { id: 1103, name: 'Tomato Pachadi',   cat: 'Pickles', prices: [150,270,490], stock: 20, status: true },
      { id: 1104, name: 'Red Chilli Karam', cat: 'Pickles', prices: [160,290,520], stock: 15, status: true },
    ] },
  { id: 12, name: 'Amma Unit-2 (Vijayawada)', cat: 'Sweets', email: 'amma2@annapoorna.in', notify: true, pay: 'UPI · amma2@okicici', bank: 'ICICI ••5560', commission: 10, sales: '41,300', payout: '37,170', status: true, type: 'veg',
    items: [
      { id: 1201, name: 'Boondi Laddu', cat: 'Sweets', prices: [220,420,800], stock: 30, status: true },
      { id: 1202, name: 'Sunnundalu',   cat: 'Sweets', prices: [260,500,950], stock: 4,  status: true },
      { id: 1203, name: 'Mysore Pak',   cat: 'Sweets', prices: [240,460,880], stock: 12, status: true },
    ] },
  { id: 13, name: 'Sri Foods', cat: 'Podulu · Karam', email: 'orders@srifoods.in', notify: false, pay: 'UPI · srifoods@okhdfc', bank: 'HDFC ••7782', commission: 14, sales: '19,800', payout: '17,028', status: true, type: 'veg',
    items: [
      { id: 1301, name: 'Karam Podi', cat: 'Podulu', prices: [120,210,380], stock: 55, status: true },
      { id: 1302, name: 'Kandi Podi', cat: 'Podulu', prices: [130,230,420], stock: 40, status: true },
      { id: 1303, name: 'Chekkalu',   cat: 'Karam',  prices: [150,280,520], stock: 18, status: true },
    ] },
]

// ----- ORDERS (with full tracking timeline + issues + vendor coordination) -----
// timeline steps: [label, time, done(0|1)]
export const orders = [
  { id: '#AP-2041', name: 'Padma R.',   city: 'London, UK',      phone: '+44 7700 900221', addr: '12 Harrow Rd, London NW10', items: 3, date: '28 Jun, 10:24', total: 1240, status: 'Delivered', type: 'veg', courier: 'BlueDart', awb: 'BD77421882', eta: 'Delivered 28 Jun',
    lines: [{ n: 'Mango Avakaya · 1kg', q: 1, p: 580 }, { n: 'Boondi Laddu · 500g', q: 1, p: 420 }, { n: 'Karam Podi · 250g', q: 2, p: 120 }],
    timeline: [['Order placed','24 Jun, 09:02',1],['Confirmed & paid','24 Jun, 09:03',1],['Packed','25 Jun, 11:20',1],['Shipped','25 Jun, 18:40',1],['Out for delivery','28 Jun, 08:10',1],['Delivered','28 Jun, 10:24',1]], issue: null },
  { id: '#AP-2042', name: 'Kiran V.',   city: 'Dubai, UAE',      phone: '+971 50 123 4567', addr: 'Al Barsha, Dubai', items: 2, date: '28 Jun, 08:15', total: 1080, status: 'Shipped', type: 'nonveg', vendor: 'Coastal Andhra Kitchen', vendorPhone: '+91 98490 11223', vendorEmail: 'orders@coastalandhra.in', courier: 'Delhivery', awb: 'DL5520771', eta: 'Est. 1 Jul',
    lines: [{ n: 'Chicken Avakaya · 1kg', q: 1, p: 920 }, { n: 'Royyala Pickle · 250g', q: 1, p: 320 }],
    timeline: [['Order placed','27 Jun, 19:40',1],['Confirmed & paid','27 Jun, 19:41',1],['Sent to vendor','27 Jun, 19:41',1],['Packed by vendor','28 Jun, 07:30',1],['Shipped','28 Jun, 08:15',1],['Out for delivery','—',0],['Delivered','—',0]],
    issue: { type: 'Delivery delayed', note: 'Customer says tracking hasn’t updated in 2 days.', open: true, raised: '29 Jun, 11:02' } },
  { id: '#AP-2040', name: 'Sandeep K.', city: 'Bengaluru',       phone: '+91 98860 55012', addr: 'HSR Layout, Bengaluru', items: 1, date: '28 Jun, 09:11', total: 699, status: 'Packing', type: 'veg', courier: '—', awb: 'pending', eta: 'Ships 30 Jun',
    lines: [{ n: 'Sankranti Festival Box', q: 1, p: 699 }],
    timeline: [['Order placed','28 Jun, 09:11',1],['Confirmed & paid','28 Jun, 09:12',1],['Packed','—',0],['Shipped','—',0],['Out for delivery','—',0],['Delivered','—',0]], issue: null },
  { id: '#AP-2039', name: 'Anitha M.',  city: 'New Jersey, USA', phone: '+1 201 555 0143', addr: 'Edison, NJ', items: 2, date: '28 Jun, 08:47', total: 860, status: 'Shipped', type: 'nonveg', vendor: 'Rayalaseema Spice Co.', vendorPhone: '+91 90000 77881', vendorEmail: 'hello@rayalaseemaspice.in', courier: 'FedEx Intl', awb: 'FX99210034', eta: 'Est. 3 Jul',
    lines: [{ n: 'Natukodi Pickle · 500g', q: 1, p: 580 }, { n: 'Egg Pickle · 250g', q: 1, p: 160 }],
    timeline: [['Order placed','26 Jun, 14:20',1],['Confirmed & paid','26 Jun, 14:21',1],['Sent to vendor','26 Jun, 14:21',1],['Packed by vendor','27 Jun, 10:05',1],['Shipped','27 Jun, 16:02',1],['Out for delivery','—',0],['Delivered','—',0]],
    issue: { type: 'Wrong item concern', note: 'Customer asked to confirm boneless vs bone-in with vendor.', open: true, raised: '28 Jun, 20:11' } },
  { id: '#AP-2038', name: 'Ravi T.',    city: 'Hyderabad',       phone: '+91 98480 33027', addr: 'Kukatpally, Hyderabad', items: 1, date: '27 Jun, 19:30', total: 300, status: 'Pending', type: 'veg', courier: '—', awb: '—', eta: 'Awaiting payment',
    lines: [{ n: 'Tomato Pachadi · 500g', q: 1, p: 270 }],
    timeline: [['Order placed','27 Jun, 19:30',1],['Confirmed & paid','—',0],['Packed','—',0],['Shipped','—',0],['Out for delivery','—',0],['Delivered','—',0]], issue: null },
  { id: '#AP-2037', name: 'Meena S.',   city: 'Toronto, CA',     phone: '+1 416 555 0199', addr: 'Scarborough, Toronto', items: 4, date: '27 Jun, 16:02', total: 800, status: 'Delivered', type: 'veg', courier: 'BlueDart', awb: 'BD77410022', eta: 'Delivered 27 Jun',
    lines: [{ n: 'Gongura Pachadi · 500g', q: 2, p: 300 }, { n: 'Mysore Pak · 250g', q: 1, p: 240 }],
    timeline: [['Order placed','22 Jun, 08:00',1],['Confirmed & paid','22 Jun, 08:01',1],['Packed','23 Jun, 09:30',1],['Shipped','23 Jun, 17:10',1],['Out for delivery','27 Jun, 09:20',1],['Delivered','27 Jun, 16:02',1]], issue: null },
]

export const ORDER_STATUSES = ['Pending', 'Packing', 'Shipped', 'Delivered']

// ----- OWNER DASHBOARD -----
export const dashboardKpis = [
  { label: 'Revenue (7d)',   value: '₹1.84L', icon: 'ph ph-currency-inr',      trend: '+12.4%', up: true },
  { label: 'Orders (7d)',    value: '342',    icon: 'ph ph-shopping-bag-open', trend: '+8.1%',  up: true },
  { label: 'New customers',  value: '128',    icon: 'ph ph-user-plus',         trend: '+19%',   up: true },
  { label: 'Avg. order value', value: '₹538', icon: 'ph ph-chart-line-up',     trend: '-2.3%',  up: false },
]
export const revenueChart = [['Mon',58],['Tue',72],['Wed',64],['Thu',88],['Fri',95],['Sat',100],['Sun',76]] // [day, %] — Sat highlighted gold
export const dashboardRecentOrders = [
  { id: '#AP-2041', name: 'Padma R.',   total: 1240, status: 'Delivered' },
  { id: '#AP-2040', name: 'Sandeep K.', total: 699,  status: 'Packing' },
  { id: '#AP-2039', name: 'Anitha M.',  total: 500,  status: 'Shipped' },
  { id: '#AP-2038', name: 'Ravi T.',    total: 300,  status: 'Pending' },
  { id: '#AP-2037', name: 'Meena S.',   total: 800,  status: 'Delivered' },
]
export const dashboardTopProducts = [
  { name: 'Mango Avakaya',   sold: 212, rev: '42k' },
  { name: 'Gongura Pachadi', sold: 188, rev: '33k' },
  { name: 'Boondi Laddu',    sold: 96,  rev: '28k' },
  { name: 'Karam Podi',      sold: 154, rev: '21k' },
]

// ----- CUSTOMERS -----
export const customers = [
  { name: 'Padma Rao',     email: 'padma@email.com',   city: 'London, UK',      orders: 14, spent: '18,240', vip: true },
  { name: 'Sandeep Kumar', email: 'sandeep@email.com', city: 'Bengaluru',       orders: 9,  spent: '9,650',  vip: true },
  { name: 'Anitha Menon',  email: 'anitha@email.com',  city: 'New Jersey, USA', orders: 7,  spent: '7,420',  vip: false },
  { name: 'Ravi Teja',     email: 'ravi@email.com',    city: 'Hyderabad',       orders: 5,  spent: '4,180',  vip: false },
  { name: 'Meena Sharma',  email: 'meena@email.com',   city: 'Toronto, CA',     orders: 4,  spent: '3,900',  vip: false },
]

// ----- MARKETING -----
export const banners = [
  { id: 1, title: 'The taste of home, hand-packed for the harvest', tag: 'Sankranti Special · Jan 14', cta: 'Shop Sankranti box', status: true },
  { id: 2, title: 'Ten days of sun. A lifetime of memory.',         tag: 'The Avakaya Collection',      cta: 'Shop pickles',       status: true },
  { id: 3, title: 'Send a little Andhra anywhere.',                 tag: 'Gift Boxes & Combos',         cta: 'Build a hamper',     status: true },
  { id: 4, title: 'Ugadi Pachadi & festive thalis',                tag: 'Ugadi · coming soon',         cta: 'Notify me',          status: false },
]
export const festivals = [
  { id: 1, name: 'Sankranti / Pongal',          date: 'Jan 14, 2027', color: '#E1A83A', enabled: true },
  { id: 2, name: 'Ugadi (Telugu New Year)',     date: 'Mar 30, 2027', color: '#2F5A3A', enabled: false },
  { id: 3, name: 'Diwali Sweets & Gifting',     date: 'Nov 8, 2026',  color: '#7A1F2B', enabled: false },
  { id: 4, name: 'Varalakshmi Vratam',          date: 'Aug 14, 2026', color: '#C0463A', enabled: false },
]
export const addons = [
  { id: 1, name: 'Festive gift wrap',            price: 49,  enabled: true,  icon: 'ph ph-gift' },
  { id: 2, name: 'Handwritten greeting card',    price: 29,  enabled: true,  icon: 'ph ph-note-pencil' },
  { id: 3, name: 'Premium wooden hamper box',    price: 199, enabled: true,  icon: 'ph ph-package' },
  { id: 4, name: 'Express festival delivery',    price: 120, enabled: false, icon: 'ph ph-truck' },
  { id: 5, name: 'No onion / no garlic prep',    price: 0,   enabled: true,  icon: 'ph ph-leaf' },
]

// ----- VENDOR PORTAL: messages, promotion requests, support tickets -----
export const vendorMessages = [
  { icon: 'ph-fill ph-megaphone', text: 'Your “Featured” placement is approved for July.', time: '2h ago', kind: 'promo' },
  { icon: 'ph-fill ph-info',      text: 'Festival demand is high this week — please keep stock ready.', time: '1d ago', kind: 'info' },
  { icon: 'ph-fill ph-bank',      text: 'Payout processed to your account.', time: '2d ago', kind: 'payout' },
]
export const promotionRequests = [
  { title: 'Feature on homepage — July',            status: 'Approved', when: '2 days ago' },
  { title: 'Sankranti banner slot',                 status: 'Pending',  when: '5 days ago' },
  { title: 'Bestseller tag for Chicken Avakaya',    status: 'Declined', when: '2 weeks ago' },
]
export const supportTickets = [
  { title: 'Update GST number on invoices',  status: 'Open',     when: '3 days ago' },
  { title: 'Payout not received — June wk 3', status: 'Resolved', when: '1 week ago' },
  { title: 'Add new pickup address',          status: 'Resolved', when: '3 weeks ago' },
]

export const promotionTypes = ['Homepage feature', 'Hero banner slot', 'Bestseller / Featured tag', 'Festival spotlight', 'Discount campaign']
export const promotionDurations = ['1 week', '2 weeks', '1 month', 'Festival period']
export const supportRequestTypes = ['Payout / settlement issue', 'Product or listing help', 'Account / bank update', 'Delivery / logistics', 'Other']
export const supportPriorities = ['Normal', 'High', 'Urgent']

// ----- SETTINGS -----
export const storeSettings = {
  storeName: 'Annapoorna Food Services',
  supportEmail: 'hello@annapoorna.in',
  phone: '+91 98480 00000',
  freeShippingThreshold: 999,
  flatShipping: 60,
  internationalShipping: true,
  cod: true,
  gstRate: 5,
  fssai: '13624...001',
}

// ----- ROLES (for the role switcher / guards) -----
export const roles = [
  { id: 'owner', name: 'Ravi (Owner)', access: 'Full access · Super admin' },
  // vendor roles map to vendors[].id with limited access (own kitchen only)
]
