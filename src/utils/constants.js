export const MOCK_SHOPS = [
  {
    id: 's1',
    name: 'A+ Campus Print',
    address: 'North Canteen 2F',
    distance: 0.5,
    rating: 4.8,
    delivery: true,
    deliveryFee: 2,
    priceBlack: 0.1,
  },
  {
    id: 's2',
    name: 'Speedy Print Shop',
    address: 'Library East Wing',
    distance: 1.2,
    rating: 4.5,
    delivery: false,
    deliveryFee: 0,
    priceBlack: 0.15,
  },
]

export const SYSTEM_DISPATCH_SHOP = {
  id: 'sys',
  name: 'System Assigned',
  address: 'Nearest Available',
  delivery: true,
  deliveryFee: 3,
  priceBlack: 0.1,
}

export const MOCK_PRINTERS = [
  {
    id: 'p1',
    name: 'HP LaserJet Pro',
    type: 'Laser',
    color: false,
    paper: 'A4',
    priceB: 0.1,
  },
  {
    id: 'p2',
    name: 'Canon iR Advance C55',
    type: 'Inkjet',
    color: true,
    paper: 'A4/A3',
    priceB: 0.2,
    priceC: 1.0,
  },
]

export const SYSTEM_PRINTER = {
  id: 'sys_p',
  name: 'Standard Printer',
  type: 'Laser',
  color: true,
  priceB: 0.1,
  priceC: 0.5,
}

export const MOCK_OWNER_ORDERS = [
  {
    id: '8823',
    file: 'Final_Thesis.pdf',
    pages: 45,
    copies: 1,
    color: false,
    price: 4.5,
  },
  {
    id: '9912',
    file: 'Poster_Design.jpg',
    pages: 1,
    copies: 5,
    color: true,
    price: 15.0,
  },
]

export const MOCK_ADMIN_APPS = [
  {
    id: 'a1',
    name: 'South Gate Print',
    owner: 'John Doe',
    phone: '13900000001',
  },
  {
    id: 'a2',
    name: 'Dorm Service Point',
    owner: 'Jane Smith',
    phone: '13900000002',
  },
]
