// Every URL of the live site keeps its path. Titles and meta descriptions are the live site's own.
// /rates/ and /area-attractions/ served duplicate copies of two pages; they now redirect to the canonical URL.
const S = ' – Hickory Grove Camp';

export const routes = [
  { path: '/', page: 'home', title: 'Hickory Grove Camp – RV Campground, Illinois, USA',
    description: 'Hickory Grove Campground and RV Park in Sheffield, Illinois. Explore camping cabins, full hookup RV sites, amenities and booking options.' },
  { path: '/hickory-grove-campground-about-us/', page: 'about', title: `About${S}`,
    description: 'Learn about Hickory Grove Campground in Sheffield, Illinois, beside the Hennepin Canal and its 80-mile bike trail.' },
  { path: '/amenities/', page: 'amenities', title: `Amenities${S}`,
    description: 'Explore Hickory Grove Camp facilities, full-hookup RV sites, pool, dog park, fishing and canal-side activities.' },
  { path: '/hickory-grove-camp-rates/', page: 'rates', title: `Rates${S}`,
    description: 'View Hickory Grove Camp tent, RV, weekly, monthly, seasonal and cabin rental rates and reservation information.' },
  { path: '/policies/', page: 'policies', title: `Policies${S}`,
    description: 'Read Hickory Grove Camp check-in, cancellation, guest, pet, campfire and campground policies.' },
  { path: '/attractions-near-hickory-grove-camp/', page: 'attractions', title: `Area Attractions${S}`,
    description: 'Discover local attractions near Hickory Grove Camp, including Princeton, the Hennepin Canal and Starved Rock State Park.' },
  { path: '/gallery/', page: 'gallery', title: `Gallery${S}`,
    description: 'Browse the Hickory Grove Camp gallery page and explore campground booking options.' },
  { path: '/contact/', page: 'contact', title: `Contact${S}`,
    description: 'Contact Hickory Grove Camp in Sheffield, Illinois, by phone or email and find the campground on the map.' },
  { path: '/rates/', page: 'redirect', to: '/hickory-grove-camp-rates/', title: `Rates${S}` },
  { path: '/area-attractions/', page: 'redirect', to: '/attractions-near-hickory-grove-camp/', title: `Area Attractions${S}` },
];

const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
export const findRoute = (pathname) => routes.find((r) => r.path === norm(pathname));
