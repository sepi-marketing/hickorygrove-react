// Site-wide facts, taken verbatim from hickorygrovecamp.com (header, footer and Contact page).
export const site = {
  name: 'Hickory Grove Camp',
  long: 'Hickory Grove Campground & RV Park',
  logo: '45c4beb2792ece7b.png', // white logo (transparent PNG) from the original header
  mark: 'favicon.png',
  place: 'Sheffield, Illinois',
};

export const contact = {
  phone: '815-454-2600',
  phoneHref: 'tel:815-454-2600',
  email: 'happycamper@hickorygrovecamp.com',
  address: '7478 1745 North Ave. | Sheffield, IL 61361',
  addressSearch: 'https://www.google.com/search?q=7478+1745+North+Ave.+%7C+Sheffield%2C+IL+61361',
  directions: 'https://www.google.com/maps/place/Hickory+Grove+Campground+and+RV+Park/@41.4012927,-89.7143143,17z/data=!4m16!1m7!3m6!1s0x8809f2d8ac4c28f3:0x241f903a10239789!2s7478+1745+N+Ave,+Sheffield,+IL+61361!3b1!8m2!3d41.4012927!4d-89.7143143!3m7!1s0x8809f2d8b2a9abfd:0xe04a5afb880f9496!5m2!4m1!1i2!8m2!3d41.4014786!4d-89.7144897',
  mapEmbed: 'https://maps.google.com/maps?q=7478%201745%20N%20Ave%2C%20Sheffield%2C%20IL%2061361%2C%20USA&t=m&z=10&output=embed&iwloc=near',
  // The original footer shows Facebook / Instagram / YouTube icons with no links. Only the Facebook page is
  // known (linked from the About page), so it is the only social link shown. See AUDIT.md.
  facebook: 'https://www.facebook.com/p/Hickory-Grove-Campground-100063760473541/',
  geo: { lat: 41.4012927, lng: -89.7143143 },
};

// Online booking (BookMySites). The header used the checkout page; every other "Book Now" the site map.
export const booking = 'https://hg.bookmysites.com/widget/map_availability';
export const bookingCheckout = 'https://hg.bookmysites.com/reservations/checkout-availability';
export const rvLife = 'https://campgrounds.rvlife.com/';

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/hickory-grove-campground-about-us/', label: 'About' },
  { to: '/amenities/', label: 'Amenities' },
  { to: '/hickory-grove-camp-rates/', label: 'Rates' },
  { to: '/policies/', label: 'Policies' },
  { to: '/attractions-near-hickory-grove-camp/', label: 'Area Attractions' },
  { to: '/gallery/', label: 'Gallery' },
  { to: '/contact/', label: 'Contact' },
];

export const footer = {
  call: 'Call Us',
  email: 'Email Us',
  directions: 'Get Direction',
  directionsSub: 'Google Navigation',
  copyright: 'Copyright © 2026 Hickory Grove Camp – All Rights Reserved. – ©Website Design Sepi Marketing',
};
