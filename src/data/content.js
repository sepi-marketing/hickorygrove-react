// Every heading, paragraph, list item, image and link of the original hickorygrovecamp.com pages, verbatim.
// Heading levels match the original (h1/h2/h3/h5/h6). Images are keyed by their original file names
// (see src/data/media.json). `[text](href)` marks an inline link exactly where the original had one.
// scripts/verify-content.mjs checks the built pages against the crawl of the live site.

const HERO = { k: '00df0ea5ae3bd634.jpg', alt: 'Aerial view of Hickory Grove Campground' }; // original header background on every page

export const home = {
  hero: {
    rating: 'Rated 5 out of 5',
    h1: 'Hickory Grove Campground & RV Park',
    tagline: 'Where Midwest Charm Meets Comfort',
    badge: { k: '9c8682ff2f7ff44a.jpg', alt: 'RV LIFE Best of the Best Campground 2025 Winner badge. Text reads: ‘RV LIFE. Best of the Best Campground. 2025 Winner. Review us at RVLIFE.com.’' },
    image: HERO,
  },
  intro: {
    h2: 'Hickory Grove Campground',
    p: [
      'Nestled in peaceful Sheffield, Illinois, Hickory Grove is a quiet, welcoming campground and RV park offering the perfect balance of nature, comfort, and adventure.',
      'Just 2 miles north of I‑80, travelers find us an easy, relaxing stop — while families and seasonal guests love our spacious shaded setting along the Hennepin Canal Parkway Trail System.',
    ],
    images: [
      { k: 'a02e6c0300295038.jpg', alt: 'Policies' },
      { k: '472d4533c9d40319.jpg', alt: 'Hickory Grove RV Resort sign it is big rig friendly' },
    ],
  },
  stay: {
    h2: 'Stay Your Style',
    lead: 'Choose from 5 charming camping cabins:',
    items: [
      '– 2 deluxe cabins with beds, heating & cooling, and electricity for a cozy getaway',
      '– 3 primitive rustic cabins for classic, affordable camping close to nature',
    ],
  },
  features: [
    { h5: 'Cool Off & Clean Up', p: 'Our beautiful walk-in swimming pool is designed for all ages, from toddlers to grandparents. Just steps away, your day of swimming ends with the comfort of a clean, comfortable experience inside our modern bathhouse with private hot shower stalls.', k: 'f50c474b6c75c2b7.jpg' },
    { h5: 'Big RV Friendly', p: 'We proudly offer 30/50-amp full hookup RV sites and pull-through campsites for large rigs up to 80 feet — a rare find for Illinois campers traveling with bigger equipment.', k: 'eabfa65302be784b.jpg' },
    {
      h5: 'Your Midwest Basecamp for Adventure',
      list: [
        '– 80+ miles of flat, shaded biking and hiking',
        '– Canal-side fishing, wildlife, sunsets, and photography',
        '– Quiet nights, grassy sites, and campfire memories',
        '– Pet-friendly paths for happy campers and happy dogs',
      ],
      k: '2ab57a837a7c18eb.jpg',
    },
  ],
  closing: 'Whether you’re a weekend traveler, a trail explorer, a family making memories, or looking for a seasonal camping community — Hickory Grove feels like home.',
  sideImages: [
    { k: '3130aa9713d84d63.jpg', alt: 'Amenities' },
    { k: 'ead1f7b2c711ca13.jpg', alt: 'Amenities' },
  ],
  explore: {
    h2: 'EXPLORE OUR CAMPGROUND',
    image: { k: 'd2e2017a26a78e4a.jpg', alt: '' },
    bg: 'hickory-explore.jpg',
    cards: [
      { h2: 'AMENITIES', k: '1dc627632a3aacf0.jpg', alt: 'Amenities', more: 'MORE', to: '/amenities/' },
      // The original "2026 RATES" card linked to the booking site map; it now opens the Rates page (AUDIT.md).
      { h2: '2026 RATES', k: 'ead1f7b2c711ca13.jpg', alt: 'Amenities', more: 'MORE', to: '/hickory-grove-camp-rates/' },
      { h2: 'CAMPGROUND MAP', k: '3130aa9713d84d63.jpg', alt: 'Amenities', more: 'MORE', to: 'https://hg.bookmysites.com/widget/map_availability' },
    ],
  },
  notice: 'Our Bathhouse doesn’t open until May 1st',
  reviews: {
    h2: 'Clients Reviews',
    items: [
      { name: 'Barbara S', title: 'Great campground! Worth every penny!', k: '0b98f1a208b28860.jpg', text: ['We stopped to camp on our way to Nebraska and this campground was amazing! Nice spacious grassy sites. This campground is very well kept. The owners were extremely helpful in giving us ideas to do around the area. We rented a couple of their pedal carts for a very reasonable rate!'] },
      { name: 'Becky', title: 'Delightful!', k: 'b646c3dc937843c9.webp', text: ['We are in an RV and found the camp delightful - very close to Hennepin Canal which was great for birdwatching, walking and/or biking. The campground was very clean, exceptionally quiet, sites quite large and Joan and Dave were just terrific. Thanks for a great 2 days'] },
      { name: 'Rodney N', title: 'Most Beautiful Campground Ever!', k: null, text: ['This is the most beautiful and peaceful place we have stayed. Lush green, tree-covered lawns with spacious camp sites encourage a long term stay. It feels like you are camping in the woods off-grid, but in reality you have 50 or 30 amp service, water and sewer.', 'Lovely walks through the park and along the canal is as peaceful a bucolic setting as you could hope. Dave and Joan have transformed Hickory Grove into a great place for an overnight, a weekend, or a long-term destination. We stayed over month and loved it!'] },
    ],
  },
};

export const about = {
  h1: 'About',
  h2: 'ABOUT US',
  hero: HERO,
  sub: 'Hickory Grove Campground',
  p: [
    'Located on the border of the Hennepin Canal and Hennepin Canal State Park, and just five minutes from Psycho Silo Saloon, the [Hickory Grove Campground](https://www.facebook.com/p/Hickory-Grove-Campground-100063760473541/) is your jump-off point for all of the area’s activities.',
    'The 80-mile long bike trail borders the campground with easy access. Hickory Grove offers all aspects of camping from [overnight to seasonal camping.](/hickory-grove-camp-rates/)',
  ],
  images: home.intro.images,
};

export const amenities = {
  h1: 'Amenities',
  h2: 'Amenities at Hickory Grove Camp',
  explore: 'EXPLORE OUR CAMPGROUND',
  hero: HERO,
  groups: [
    {
      h2: 'Facilities', k: '1dc627632a3aacf0.jpg', alt: 'Amenities',
      items: ['15 pull-thru sites with 50 amp service, to accommodate large RVs', 'All RV and Trailer sites are Full Hookup', '103 overnight sites', 'Shaded lots for weekend camping', '[30/50 amp, full hookup](/hickory-grove-camp-rates/)'],
    },
    { h2: '[Additional Services](/hickory-grove-camp-rates/)', items: [] },
    {
      h2: 'Campground Features', k: 'ead1f7b2c711ca13.jpg', alt: 'Amenities',
      items: ['Pool', 'Ice available on site', 'Park access to the Hennepin Canal', '3 miles of road access for walking in the park', 'Dog park'],
    },
    {
      h2: 'Activities Available', k: '3130aa9713d84d63.jpg', alt: 'Amenities',
      items: ['Fishing', '[Large field](/attractions-near-hickory-grove-camp/)', 'Kayak launch available at the park to the canal', '[80-mile bike trail along the Hennepin Canal](https://dnr.illinois.gov/parks/park.hennepincanal.html)'],
    },
  ],
  note: '[*Cabin and Trailer rental available – please contact for pricing and availability*](/contact/)',
};

export const rates = {
  h1: 'Rates',
  h2: 'Rates',
  hero: HERO,
  image: { k: 'b0f8323366ff518a.jpg', alt: 'Hickory Grove Camp rates' },
  notice: 'Reservations for the 2027 season open on January 2nd , 2027',
  intro: 'Discover the affordable rates offered by Hickory Grove Campground. Whether you’re planning a weekend getaway or an extended vacation, we offer competitive pricing for all our accommodations.',
  // Original accordion: titles were accordion tabs (not headings); content kept line for line.
  groups: [
    { title: 'Tents', price: '$50', unit: 'per night', lines: ['– Tents – $50 per night', '– 2 adults and 2 children per site', '– Tents and pop-up tents not permitted at full-hookup sites'] },
    { title: 'Motorhomes/Trailers', price: '$55', unit: 'per night', lines: ['– $55 per night. Additional fees for credit cards may apply.', '– 2 adults and 2 children per site.', '– $15 per night for each additional adult, $5 per night for each additional child.', '– Sites are full hookup, with electricity, water, and sewer. 20, 30, and 50 AMP sites are available.', '*Trailer rentals are available – please contact for pricing and availability*'] },
    { title: 'Weekly Rates', price: '$330', unit: '7 nights + electric', lines: ['– Our weekly fee is $330.00, plus electric (7 nights).', '*Please [Contact us](/contact/) for more information on our weekly rates.*'] },
    { title: 'Monthly Rates', price: '$650', unit: 'per month + electric', lines: ['– Our monthly fee is $650 plus electric', '– Limited availability', '– If more than two people are staying in a camper, the price will be higher.', '*Please [Contact us](/contact/) for more information on monthly rates*'] },
    { title: 'Seasonal Rates', price: '$2900', unit: 'per season + electric', lines: ['– Our seasonal rate is $2900 plus electric, paid annually.', '*Please [Contact us](/contact/) for availability and more information on seasonal rates*'] },
  ],
  cabins: {
    title: 'Cabin Rental',
    pets: 'PETS ARE NOT PERMITTED IN CABINS',
    items: [
      { name: 'Cabin 1', price: '$70', lines: ['– 2-night minimum, 3-night minimum on holiday weekends', '– Sleeps 2 adults and 2 kids', '– 1 double bed and bunk beds', '– $70.00 per night'], linens: '*PLEASE BRING OWN LINENS*' },
      { name: 'Cabins 2-3', price: '$70', lines: ['– 2-night minimum, 3-night minimum on holiday weekends', '– Sleeps 2 adults', '– 1 double bed', '– $70.00 per night'], linens: '*PLEASE BRING OWN LINENS*' },
      { name: 'Cabin 4', price: '$85', lines: ['– 2-night minimum, 3-night minimum on holiday weekends', '– Sleeps 2 adults', '– Includes a bedroom and a sitting-room', '– 1 double bed', '– $85.00 per night'], linens: '*PLEASE BRING YOUR OWN LINENS*' },
      { name: 'Cabins 5-6, DELUXE CABINS', price: '$125', deluxe: true, lines: ['– 2-night minimum, 3-night minimum on holiday weekends', '– Sleeps 2 adults and 2 kids', '– 1 double bed', '– Sleeper sofa', '– Kitchenette (incl. microwave, mini-fridge, sink, 2-burner stove)', '– AC/Heat', '– Bathroom with shower'], linens: '*PLEASE BRING YOUR OWN LINENS*', after: '– $125.00 per night, plus $30.00 flat cleaning fee' },
    ],
    rules: ['2-night rental required for all cabins.', '3-night stay required for holidays.'],
    images: [{ k: '1dc627632a3aacf0.jpg', alt: 'Inside a camping cabin' }, { k: '467d169e38c3084e.jpg', alt: 'Deluxe cabin interior' }, { k: '3130aa9713d84d63.jpg', alt: 'Camping cabins' }],
  },
};

export const policies = {
  h1: 'Policies',
  h2: 'POLICIES',
  hero: HERO,
  image: { k: 'f12fe5abd7f064fc.jpg', alt: 'Campground Policies' }, // 1536px copy of the policies image (4547855ec30b97c6.jpg is its 1024px variant)
  items: [
    { h5: 'Check-in/Check-out', icon: 'clock', p: ['– Check-in begins at 1:00 PM. Early check-in fee of $20 can be arranged if the site is available. Please call ahead for early check-in arrangements.', '– To park after dark, please call and make prior arrangements.', '– Check out before 12:00pm'], book: true },
    { h5: '[Cancellation Policy (excluding holiday weekends)](/hickory-grove-camp-rates/)', label: 'Cancellation Policy (excluding holiday weekends)', icon: 'calendar', p: ['– Cancellations over 14 days in advance are subject to a full refund, minus a $18 administrative fee.', '– Cancellations under 14 days in advance will be refunded, minus a one-night site rental fee.', '– For cancellations under 48 hours before reservation date, a campground credit will be issued for a future stay. The credit is valid for the remaining camping season and excludes holidays.'] },
    { h5: 'Cancellation Policy (holiday weekends)', icon: 'calendarx', p: ['– Cancellations more than 14 days in advance are subject to a full refund, minus a $18 administrative fee.', '– Cancellations less than 14 days in advance are entitled to no refund and no credit.'] },
    { h5: '[Tents](/hickory-grove-camp-rates/)', label: 'Tents', icon: 'tent', p: ['– Tents are allowed on designated tent sites only, and one tent is permitted per site. There will be no tents allowed to be pitched on the same site as an RV site (A screen tent with no floor over a picnic table is allowed).'] },
    { h5: 'Registered Guests', icon: 'users', p: ['– To reserve a campsite you must be 21 years of age or older. All visitors must register with the office and pay the appropriate guest fees'] },
    { h5: 'Campfires', icon: 'flame', p: ['– Campfires are the responsibility of the guest. Federal law and campground policy require that campfires must be contained in the designated fire ring. Fires must be attended at all times and extinguished when leaving them unattended. Fires must be thoroughly doused with water by 11:00 pm. Do not move fire ring. Cutting of any standing trees on the premises is prohibited.'] },
    { h5: 'Occupancy Restrictions', icon: 'home', p: ['– Occupancy is based on 4 family (two adults and two dependents) members per campsite. There is a $15 fee per additional adult and $5 fee per additional child. A maximum of 2 vehicles is allowed per site.'] },
    { h5: 'Speed Limit', icon: 'gauge', p: ['For the safety and consideration of other guests, the campground speed limit is 5 M.P.H.'] },
    { h5: 'Trash Disposal', icon: 'trash', p: ['Please help us protect the environmental quality of the campground by placing garbage in the dumpsters located near the front of the park. Please do not burn or leave trash.'] },
    { h5: 'Quiet Hours', icon: 'moon', p: ['– Quiet hours are in effect from 11:00 pm through 7:00 am. Quiet hours during the week run from 10:00 pm to 8:00 am. Parents, please see that your children observe the rules. Kids under age 18 must be accompanied by an adult after 10:00 pm.'] },
    { h5: 'Fireworks', icon: 'sparkles', p: ['– Fireworks are not permitted at the campground.'] },
    { h5: 'Pets', icon: 'paw', p: ['– Pets are welcome when kept quiet, attended to, cleaned up after, and are leashed at all times. Aggressive dogs must be muzzled. There will be a charge for pets that are a nuisance.'] },
    { h5: 'Vehicles', icon: 'car', p: ['– Golf carts are allowed but must be insured and driven by a licensed driver. Washing of vehicles is not allowed. All vehicles must stay on roads and gravel pads of sites. Do not drive on the grass. Generators are not allowed.'] },
    { h5: 'Gray Water', icon: 'droplet', p: ['Gray water cannot be emptied on the grounds. It must be disposed of in the campsite sewer receptacle or dump station.'] },
    { h5: 'Damages', icon: 'shield', p: ['Anyone who damages campground property will be liable for the cost of repairs or replacement. Customers will be held responsible for any theft of campground property.'] },
  ],
};

export const attractions = {
  h1: 'Area Attractions',
  h2: 'Attractions near Hickory Grove',
  h3: 'Things to do near Hickory Grove',
  hero: HERO,
  cta: 'Click For Rates',
  images: [{ k: '2ab57a837a7c18eb.jpg', alt: 'Hennepin Canal trail' }, { k: '5ac491ef32152d98.jpg', alt: 'Bridge on the Hennepin Canal trail' }],
  items: [
    { h5: '[Princeton Tourism](https://princetontourism.org/)', label: 'Princeton Tourism', tag: 'Shopping & history', p: '– Indulge in the sophisticated charm of this small town’s upscale boutique shopping and local art, vintage covered bridges and other historic landmarks.' },
    { h5: '[Owen Lovejoy Homestead](https://www.enjoyillinois.com/explore/listing/owen-lovejoy-homestead-1/)', label: 'Owen Lovejoy Homestead', tag: 'History', p: '– A Former Station on the Underground Railroad, the Lovejoy Homestead is located at the eastern edge of Princeton, Illinois, and was the home of the Denham and Lovejoy families for nearly 100 years.' },
    { h5: 'Hennepin Canal', tag: 'Outdoors', p: '– Bike, hike, walk or paddle some or all of the Hennepin Canal and its miles of surfaced, equestrian or hiking trails.' },
    { h5: 'Starved Rock State Park', tag: 'Outdoors', p: '– Seasonal waterfalls, inspiring bluffs and canyons dominate the landscape at Starved Rock. Activities include hiking, canoeing, cross-country ski trails, fishing and picnicking.' },
    { h5: 'Bishop Hill State Historic Site', tag: 'History', p: '– Restored 19th Century Swedish communal settlement. Bishop Hill is a National Historic Landmark. The village has five museums, three restaurants and 20 unique gift shops.' },
    { h5: 'Festival 56', tag: 'Theater', p: '– Small Town, Big Drama. Festival 56 is to present a wide selection of the most memorable plays and musicals throughout history, from the plays of William Shakespeare to the new generation of Broadway composers.' },
    { h5: 'Paxton’s Corner Coop', tag: 'Treats', p: 'A is a fun family stop to get hand dipped ice cream, mouthwatering cupcakes, cinnamon rolls and more! Also special orders!' },
    { h5: 'Myrtle’s Pie', tag: 'Treats', p: '– Myrtle’s Pie Shop is known for their variety of homemade pies. Call a day in advance to order a special whole pie or to reserve a slice or two!! We have lots of whole & sliced pie available daily!!' },
    { h5: 'Prime Quarter', tag: 'Dining', p: '– Quality USDA Choice beef, hot out of the oven baked potatoes and a build your own unlimited salad bar with nearly two dozen items! Top that off with family and friends having fun around a live hickory grill, a great price and you’ve got the makings of an exceptional dining value.' },
    { h5: 'Z-Tour', tag: 'Cycling', p: '– Ride some of the best bike roads that northwest Illinois has to offer. The routes will feature loops that incorporate hills, rolling terrain, beautiful views of Bureau Creek with minimal traffic, beginning and ending at Princeton’s beautiful Zearing Park.' },
  ],
};

// Gallery order is the original Elementor gallery order.
const G = [
  ['7847334867573558.jpg', 'Travel trailer and pickup at a grassy campsite'],
  ['b9e4fc6decc9cc02.jpg', 'RVs parked under tall shade trees'],
  ['849ca1a94931a20b.jpg', 'Bison statue on the campground lawn'],
  ['9a5a4b42fd80ebaf.png', 'Aerial view of the RV sites'],
  ['eaf2e2908e8bb257.jpg', 'Gravel lane through the shaded grove'],
  ['3d5356e36180c20e.jpg', 'Camping cabin among the trees'],
  ['7c2974e0605763e7.jpg', 'Quiet water beside a stone bench'],
  ['a02e6c0300295038.jpg', 'Happy camper dog on the grass'],
  ['2a4364d9cbbb86d7.jpg', 'Aerial view of the pool, bathhouse and campsites'],
  ['ad1ada1feea69aa2.jpg', 'Hickory Grove Campground welcome sign'],
  ['f50c474b6c75c2b7.jpg', 'Swimming pool at sunset'],
  ['2211266874b9750e.jpg', 'Playground and open lawn'],
  ['f27ef6d1ebad911d.jpg', 'Cabin porch with bicycles'],
  ['5ac491ef32152d98.jpg', 'Iron truss bridge on the Hennepin Canal trail'],
  ['d17217f95d1e2d75.jpg', 'Aerial view of the wooded campground beside the canal'],
  ['00df0ea5ae3bd634.jpg', 'Aerial view of the campground in the trees'],
  ['076efae2ff941195.jpg', 'RVs on a shady lawn'],
  ['41051daafbb5ec96.jpg', 'Fenced swimming pool'],
  ['d9bbaa33451014a7.jpg', 'Rustic camping cabin'],
  ['467d169e38c3084e.jpg', 'Deluxe cabin interior'],
  ['d91f34c388f6e1c9.jpg', 'Sunset behind the trees'],
  ['ead1f7b2c711ca13.jpg', 'Hickory Grove Campground sign and evergreen'],
  ['1dc627632a3aacf0.jpg', 'Cabin interior with bed'],
  ['2ab57a837a7c18eb.jpg', 'Hennepin Canal trail'],
  ['3130aa9713d84d63.jpg', 'Cabins behind orange day lilies'],
  ['b984b36900a6b318.jpg', 'Aerial view of the campground'],
  ['7d4d738e4bfa745a.jpg', 'RV under big shade trees with a tire swing'],
  ['eabfa65302be784b.jpg', 'Big-rig motorhomes at gravel sites'],
  ['e70e05c7a45e71f2.jpg', 'Wooded walking path'],
  ['7a964abbe236065b.jpg', 'Entrance sign and flower bed'],
  ['be45476e23ecea8c.jpg', 'Motorhome at a shaded site'],
];

export const gallery = {
  h1: 'Gallery',
  h2: 'GALLERY',
  hero: { k: 'b984b36900a6b318.jpg', alt: 'Aerial view of the campground' },
  p1: 'Welcome to the [Hickory Grove Camp](/) Gallery! Browse through our collection of photos to get a glimpse of the beautiful scenery, top-notch facilities, and exciting activities that await you at our campground.',
  p2: 'Explore Our Campground: Take a virtual tour of Hickory Grove Camp through our photos. From cozy campsites to scenic trails, our gallery showcases the best of what we have to offer.',
  // The original gallery images had no alt text; these describe each photo for screen readers.
  images: G.map(([k, alt]) => ({ k, alt })),
};

export const contactPage = {
  h1: 'Contact',
  h2: 'Contact Hickory Grove Camp',
  hero: HERO,
  intro: 'We’re here to help! Contact Hickory Grove Camp for any questions, reservations, or information about our campground. We look forward to hearing from you.',
  form: { name: 'Name', email: 'Email', message: 'Message', submit: 'Send' },
  image: { k: 'ad1ada1feea69aa2.jpg', alt: 'Contact Hickory Grove Camp' },
  visit: 'Visit us',
  labels: { address: 'ADDRESS:', phone: 'PHONE:', email: 'EMAIL:' },
  call: 'PLEASE FEEL FREE TO CALL WITH QUESTIONS WE ANSWER THE PHONE.',
};
