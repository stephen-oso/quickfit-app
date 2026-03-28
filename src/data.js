export const CATEGORIES = ['All', 'Plumbing', 'Electrical', 'HVAC', 'Gas', 'Drywall', 'Tools', 'Safety'];

export const PRODUCTS = [
  // Plumbing
  { id: 1,  name: '1/2" Ball Valve Brass',  category: 'Plumbing',   emoji: '🔧', price: 14.99, eta: '22 min', store: 'Ferguson',         bgColor: '#E2F5EC' },
  { id: 2,  name: 'SharkBite 3/4" Coupler', category: 'Plumbing',   emoji: '🔗', price: 9.49,  eta: '22 min', store: 'Ferguson',         bgColor: '#E2F5EC' },
  { id: 3,  name: 'P-Trap 1-1/2"',          category: 'Plumbing',   emoji: '🚿', price: 11.99, eta: '28 min', store: 'National Plumbing', bgColor: '#E2F5EC' },
  { id: 4,  name: 'Wax Ring Kit',            category: 'Plumbing',   emoji: '🪣', price: 8.49,  eta: '22 min', store: 'Ferguson',         bgColor: '#E2F5EC' },
  // Electrical
  { id: 5,  name: '20A GFCI Outlet',         category: 'Electrical', emoji: '⚡', price: 22.49, eta: '31 min', store: 'Home Depot Pro',   bgColor: '#E6F0FB' },
  { id: 6,  name: '15A Circuit Breaker',     category: 'Electrical', emoji: '🔌', price: 18.99, eta: '40 min', store: 'Rexel',            bgColor: '#E6F0FB' },
  { id: 7,  name: '14-2 NMD Wire 15m',       category: 'Electrical', emoji: '🔋', price: 34.99, eta: '40 min', store: 'Rexel',            bgColor: '#E6F0FB' },
  { id: 8,  name: 'Junction Box 4"',          category: 'Electrical', emoji: '📦', price: 6.49,  eta: '31 min', store: 'Home Depot Pro',   bgColor: '#E6F0FB' },
  // HVAC
  { id: 9,  name: 'R-410A Refrigerant',       category: 'HVAC',      emoji: '❄️', price: 189.00, eta: '45 min', store: 'Wolseley',        bgColor: '#E6F0FB' },
  { id: 10, name: '24V Programmable Thermostat', category: 'HVAC',   emoji: '🌡️', price: 44.99, eta: '45 min', store: 'Wolseley',         bgColor: '#E6F0FB' },
  { id: 11, name: 'Furnace Filter 4pk',       category: 'HVAC',      emoji: '💨', price: 29.99, eta: '45 min', store: 'Wolseley',         bgColor: '#E6F0FB' },
  // Gas
  { id: 12, name: 'Gas Flex Line 24"',        category: 'Gas',       emoji: '🔥', price: 19.99, eta: '35 min', store: 'Ferguson',         bgColor: '#FFF0E8' },
  // Drywall
  { id: 13, name: 'Drywall Screws 5lb',       category: 'Drywall',   emoji: '🔩', price: 12.99, eta: '28 min', store: 'Home Depot Pro',   bgColor: '#F4F6F4' },
  { id: 14, name: 'Joint Compound 4.5L',      category: 'Drywall',   emoji: '🪣', price: 16.49, eta: '28 min', store: 'Home Depot Pro',   bgColor: '#F4F6F4' },
  // Tools
  { id: 15, name: 'Tapcon Screws 50pk',       category: 'Tools',     emoji: '🔩', price: 14.99, eta: '28 min', store: 'Home Depot Pro',   bgColor: '#FFF0E8' },
  { id: 16, name: 'Wedge Anchors 3/8"',       category: 'Tools',     emoji: '⚙️', price: 21.99, eta: '28 min', store: 'Home Depot Pro',   bgColor: '#FFF0E8' },
  // Safety
  { id: 17, name: 'Nitrile Gloves 100pk',     category: 'Safety',    emoji: '🧤', price: 18.99, eta: '22 min', store: 'Ferguson',         bgColor: '#E2F5EC' },
  { id: 18, name: 'Safety Glasses CSA',       category: 'Safety',    emoji: '🥽', price: 5.99,  eta: '22 min', store: 'Ferguson',         bgColor: '#E2F5EC' },
];

export const STORES = [
  {
    id: 1,
    name: 'Ferguson Supply',
    distance: '0.8 km',
    eta: '22 min',
    rating: 4.8,
    hours: '7:00 am – 6:00 pm',
    categories: ['Plumbing', 'Gas', 'Safety'],
    open: true,
  },
  {
    id: 2,
    name: 'Home Depot Pro',
    distance: '1.4 km',
    eta: '31 min',
    rating: 4.6,
    hours: '6:00 am – 9:00 pm',
    categories: ['Electrical', 'Drywall', 'Tools'],
    open: true,
  },
  {
    id: 3,
    name: 'Wolseley HVAC',
    distance: '2.1 km',
    eta: '45 min',
    rating: 4.7,
    hours: '7:30 am – 5:00 pm',
    categories: ['HVAC'],
    open: true,
  },
  {
    id: 4,
    name: 'Rexel Electric',
    distance: '2.9 km',
    eta: '40 min',
    rating: 4.5,
    hours: '7:00 am – 5:30 pm',
    categories: ['Electrical'],
    open: true,
  },
  {
    id: 5,
    name: 'National Plumbing',
    distance: '3.4 km',
    eta: '55 min',
    rating: 4.4,
    hours: '8:00 am – 5:00 pm',
    categories: ['Plumbing'],
    open: false,
  },
];
