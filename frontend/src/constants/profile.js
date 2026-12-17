export const USER_PROFILE = {
  initials: 'MS',
  name: 'Mayank Singh',
  tier: 'Gold Member',
  phone: '+91 8354059397',
  email: 'mayank.singh@gmail.com',
  address: '742 Evergreen Terrace, Springfield'
};

export const INITIAL_PRESCRIPTIONS = [
  {
    id: 'RX-99214',
    doctor: 'Dr. Sarah Jenkins, MD',
    hospital: 'St. Jude Clinical Center',
    date: 'Oct 24, 2026',
    status: 'Verified',
    medications: 'Paracetamol 500mg, Cetirizine 10mg'
  },
  {
    id: 'RX-88401',
    doctor: 'Dr. Robert Mitchell',
    hospital: 'Apex Health Specialists',
    date: 'Sep 12, 2026',
    status: 'Fulfilled',
    medications: 'Vitamin D3 Drops 1000 IU'
  }
];

export const TRACKING_STEPS = [
  { icon: '✓', color: 'var(--success)', label: 'Order Placed', muted: false },
  { icon: '✓', color: 'var(--success)', label: 'Pharmacist Verified', muted: false },
  { icon: '⚡', color: 'var(--primary)', label: 'Dispatched', muted: false },
  { icon: '○', color: 'var(--text-muted)', label: 'Delivered', muted: true }
];

export const PRESCRIPTION_STATUS_BADGE = {
  Verified: 'badge-green',
  Fulfilled: 'badge-teal'
};

export const STATIC_PREFERENCES = [
  {
    title: 'Primary Shipping Address',
    description: '742 Evergreen Terrace, Suite 102, Springfield 97477',
    badge: 'Verified',
    badgeClass: 'badge-teal'
  },
  {
    title: 'Prescription Auto-Refill',
    description: 'Automatically prompt repeat orders before dosage runs out',
    badge: 'Enabled',
    badgeClass: 'badge-green'
  },
  {
    title: 'Delivery SMS & WhatsApp Alerts',
    description: 'Receive live driver GPS tracking and dispatch updates',
    badge: 'Active',
    badgeClass: 'badge-green'
  }
];
