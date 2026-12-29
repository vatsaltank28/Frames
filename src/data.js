// Every fact here comes from frames.net.in or the company profile PDF. See PROJECT_AUDIT.md for sources and open questions.
export const SITE = 'https://frames.net.in';
export const nav = [['/about', 'About us'], ['/shows', 'Shows'], ['/studios', 'Studios'], ['/culture', 'Culture'], ['/careers', 'Careers'], ['/contact', 'Contact us']];
export const contact = {
  general: ['022 46038304', 'tel:+912246038304'], business: 'contact@frames.net.in', careers: 'careers@frames.net.in',
  address: ['606, 6th Floor, Morya Landmark II,', 'Opp. Infinity Mall, New Link Rd, Andheri West,', 'Mumbai, Maharashtra 400053, India'],
  map: 'https://www.google.com/maps/search/?api=1&query=Frames+Production+Company+Morya+Landmark+II+Andheri+West+Mumbai',
  social: [['Instagram', 'https://www.instagram.com/framesproductioncompany/?hl=en'], ['YouTube', 'https://youtube.com/@framesproductioncompanypvt2371'], ['LinkedIn', 'https://in.linkedin.com/company/frames-production-company-pvt-ltd'], ['Facebook', 'https://www.facebook.com/framesproductions.net.in/']],
};
export const showreel = 'https://s3.ap-south-1.amazonaws.com/website.assets/videos/show_reels/FRAMES-SHOWREEL.mp4';
export const stats = [[25, 'Networks', 'From Sony, Star and Zee to Discovery and Amazon MX Player.'], [100, 'Shows', 'Reality, comedy, daily soaps, documentaries, game shows and films.'], [700, 'Episodes per year', 'Shot, posted and delivered as finished masters.'], [2500, 'Hours of programming', 'On television and streaming platforms across India.']];
export const featured = [
  { t: 'India’s Best Dancer Season 5', n: 'Sony Entertainment Television', i: 'shows/ibd5', v: 'ibd5' },
  { t: 'Wheel of Fortune', n: 'Sony Entertainment Television', i: 'shows/wheel-of-fortune', v: 'wheel' },
  { t: 'Hip Hop India: Season 2', n: 'Amazon MX Player', i: 'shows/hip-hop-india-2', v: 'hiphop' },
  { t: 'Me Honar Superstar: Chote Ustaad Season 4', n: 'Star Pravah', i: 'shows/me-honar-4', v: 'honar' },
  { t: 'Ata Hou De Dhingana 5', n: 'Star Pravah', i: 'shows/dhingana-5', v: 'dhingana' },
  { t: 'Deep Jyoti', n: 'Zee Marathi', i: 'shows/deep-jyoti', v: 'deepjyoti' },
  { t: 'Star Pravah Parivar Puruskar', n: 'Star Pravah', i: 'shows/pravah-puruskar', v: 'puraskar' },
];
const c = (cat, list) => list.map(([t, i, n]) => ({ t, i: 'shows/' + i, n, cat }));
export const categories = ['Unscripted', 'Daily soaps', 'Digital', 'Branded content', 'Factual', 'Regional', 'Comedy', 'Events', 'Game shows', 'Films'];
export const catalogue = [
  ...c('Unscripted', [['Dance India Dance', 'unscripted-did', 'Zee TV'], ['Dance Deewane Juniors', 'unscripted-dace-deewae-juiors'], ['Dance Champions', 'unscripted-dance-chapmpions'], ['DID Dance Ke Superkids', 'unscripted-dance-ke-super-kids']]),
  ...c('Daily soaps', [['Ajooni', 'daily-soaps-ajooni', 'Star Bharat'], ['Deep Jyoti', 'daily-soaps-deep-jyoti', 'Zee Marathi'], ['Laxmichya Paulanni', 'daily-soaps-laxmichyapavlani'], ['Preeti Pari Tujvari', 'daily-soaps-priti-pari-tujavari']]),
  ...c('Digital', [['Dance+ Pro', 'digital-dance-plus-7', 'Disney+ Hotstar'], ['Back Benchers', 'digital-back-bechers'], ['Datebaazi', 'digital-datebaaz', 'Amazon miniTV'], ['Jio Dhan Dhana Dhan', 'digital-jio-dhan-dhana-dhan']]),
  ...c('Branded content', [['Discovery Real Heroes', 'branded-content-heros', 'Discovery'], ['vivo Imagine', 'branded-content-vivo', 'Discovery'], ['Hero Indian Super League', 'branded-content-super-legue'], ['Pepsi: Yeh Dil Maange More', 'branded-content-pepsi']]),
  ...c('Factual', [['Humans in the Wild', 'factual-humans', 'Discovery'], ['India Decides', 'factual-india-decides'], ['Inside Out: The Legacy of Trust', 'factual-inside-out'], ['BSE event', 'factual-bse-evet']]),
  ...c('Regional', [['Ata Hou De Dhingana', 'regional-ahdd1', 'Star Pravah'], ['Ata Hou De Dhingana 2', 'regional-ahdd2', 'Star Pravah'], ['Ata Hou De Dhingana 3', 'regional-ahdd3', 'Star Pravah'], ['Ata Hou De Dhingana 4', 'regional-ahdd4', 'Star Pravah']]),
  ...c('Comedy', [['The Kapil Sharma Show', 'comedy-tkss', 'Sony TV'], ['Gangs of Filmistaan', 'comedy-gof'], ['Kanpur Wale Khuranas', 'comedy-kwk'], ['The Drama Company', 'comedy-tdc']]),
  ...c('Events', [['Dhinchak Diwali 2025', 'events-m1', 'Star Pravah'], ['Dhinchak Diwali 2023', 'events-m2', 'Star Pravah'], ['Star Pravah Parivar Ganeshotsav 2021', 'events-m3', 'Star Pravah'], ['Star Pravah Ganeshotsav 2023', 'events-m4', 'Star Pravah']]),
  ...c('Game shows', [['Family Time with Kapil Sharma', 'games-shows-g2'], ['Smart Jodi', 'games-shows-g3'], ['Dugout Dishoom', 'games-shows-g1'], ['Soon Sasu Soon', 'games-shows-g4']]),
  ...c('Films', [['Home Sweet Home', 'films-f2'], ['Mann Fakiraa', 'films-f4'], ['Kaal', 'films-f3'], ['Chhoomantar', 'films-f1']]),
];
export const partners = [['star', 'Star'], ['sony', 'Sony Entertainment Television'], ['zeetv', 'Zee TV'], ['colors', 'Colors Viacom18'], ['doordarshanprasarbharti', 'Doordarshan, Prasar Bharati'], ['warnerbrosdiscoverylogo', 'Warner Bros. Discovery'], ['amazon-mx-player-logo', 'Amazon MX Player'], ['nationalgeographiclogo', 'National Geographic'], ['sonysab', 'Sony SAB'], ['viulogo', 'Viu'], ['amazonminitv', 'Amazon miniTV'], ['z-new-logo', 'Z TV'], ['timesinternet', 'Times Internet']];
export const services = [
  ['Ideation & Conceptualization', 'Every groundbreaking project begins with a pathbreaking plan. Our brainstorming sessions generate ideas, then refine them into concepts you can act on, so your vision stays both innovative and achievable.', 'culture/8703', 'The team in a meeting around a long table'],
  ['Budgeting', 'Transparency sits at the core of our budgeting. Everything spent is an investment in your project, giving you the best production value without compromising on quality.', 'culture/8841', 'Colleagues reviewing work at a desk'],
  ['Collaboration with Brands', 'We co-create content IPs with brands. Working together from the start means the content resonates with its audience and stays aligned with the brand’s identity and goals.', 'culture/8874', 'Two colleagues talking over a laptop'],
  ['Execution', 'From the first call of action to the final cut, we manage everything: shooting, post-production and final master delivery, for digital platforms or TV broadcast.', 'lot/set-camera', 'A camera, lights and a crane set up on the studio lane'],
  ['Content for Brand-building', 'Strong content is the cornerstone of brand-building. We make work that captures attention, then keeps building your message, identity and values.', 'shows/planet-healers', 'A presenter recording outdoors for Planet Healers'],
  ['IP Creation', 'We create viewer-friendly, compelling content and stay with it after launch, with ongoing management, updates and analysis so it keeps attracting, engaging and retaining viewers.', 'shows/pravah-puruskar', 'Dancers on the Star Pravah Parivar Puruskar stage'],
];
export const awards = [['ita', 'The Indian Television Academy Awards'], ['telly-awards', 'Indian Telly Awards'], ['go-green-award', 'S3 Honour Awards'], ['iwmbuzz-difital-awards', 'IWMBuzz Digital Awards'], ['zee-rishtey-awards', 'Zee Rishtey Awards'], ['big-starentertainment-awards', 'Big Star Entertainment Awards'], ['india-web-fest', 'India Web Fest, Season 5'], ['gold-awards', 'Gold Awards'], ['india-5000-best-msme-awards', 'India 5000 Best MSME Awards'], ['guinness-world-records', 'Guinness World Records certificate of participation, 2012']];
export const culture = [['8703', 'A production meeting under the pendant light'], ['8894', 'Four Framers gathered round one laptop'], ['8620', 'Editors at work on the office floor'], ['8806', 'The office lounge, with its arched stained-glass door and wall of frames'], ['8713', 'Working in front of the illustrated wall'], ['8787', 'The team around the conference table'], ['8731', 'A Framer with a laptop in front of the poster wall'], ['8874', 'A conversation on the terrace'], ['8611', 'Two colleagues checking a cut together'], ['8841', 'Reviewing work at the desk'], ['8712', 'Sharing a screen and a laugh']];
export const floors = [
  { id: 1, l: 120, w: 100, h: 40, pair: 0 }, { id: 2, l: 70, w: 55, h: 30, pair: 0 },
  { id: 3, l: 120, w: 100, h: 35, pair: 1 }, { id: 4, l: 80, w: 60, h: 30, pair: 1 },
];
export const rooms = [
  [['Make-up rooms', '15 × 15 ft', 4], ['Rehearsal halls', '30 × 20 ft', 5], ['Meeting rooms', '14 × 13 ft', 14], ['Meeting room', '14 × 24 ft', 1], ['General make-up rooms', '15 × 20 ft', 15], ['Production store rooms', '', 3], ['Food area', '', 1], ['Large dress room', '', 1]],
  [['Meeting rooms', '12 × 15 ft', 2], ['Make-up rooms', '10 × 10 ft', 10], ['Production store rooms', '', 3]],
];
export const lot = [['aerial-roofs', 'The lot from above, with the lane between the floors'], ['gate-sign', 'The main gate and the Frames sign'], ['facade', 'The blue boundary wall and studio 1A behind it'], ['set-crane', 'Camera and crane set up on the lane'], ['yard-stages', 'The yard, with two stages facing it'], ['floor-door', 'Inside an empty floor, loading door open'], ['rehearsal-hall', 'The rehearsal hall'], ['covered-stage', 'The covered stage'], ['corridor', 'The corridor to the make-up rooms'], ['lane-planters', 'The paved studio lane'], ['makeup-room', 'A make-up room with lit mirrors'], ['yard-corner', 'Trees along the edge of the yard'], ['meeting-room', 'A meeting room'], ['lane-seating', 'Seating beside the shrine at the lane entrance'], ['approach-road', 'The approach road'], ['makeup-long', 'The long make-up room'], ['aerial-ridge', 'The studios seen over the treeline'], ['yard-stages-wide', 'Stages and canopy from across the yard'], ['gate', 'The gate, with planters on both sides'], ['lane-shrine', 'Looking down the lane from the entrance'], ['covered-stage-mat', 'Rehearsal mats on the covered stage'], ['floor-empty', 'A clear floor before a build'], ['workshop', 'Crew building under the canopy'], ['yard-trees', 'Open ground beside the yard'], ['lane', 'The lane in the afternoon'], ['lane-evening', 'The lane in the evening'], ['floor-exterior', 'The outside wall of a floor'], ['floor-lane', 'Between two floors at dusk'], ['yard-barn', 'The orange stage at the end of the yard'], ['yard-wall', 'The far side of the yard'], ['covered-stage-floor', 'Timber flooring on the covered stage'], ['covered-stage-near', 'The covered stage, looking to the lane'], ['covered-stage-far', 'The covered stage from the back'], ['gate-road', 'The gate from across the road'], ['approach-wall', 'Palms along the boundary wall'], ['approach-palms', 'Planters by the approach road'], ['lane-shade', 'Shade falling across the lane'], ['set-camera', 'A camera under its cover, ready to roll']];
export const kala = [['12,500 sq ft', 'soundproof, air-conditioned hall'], ['10', 'deluxe rooms on location'], ['8', 'make-up rooms'], ['5,000 sq ft', 'rooftop'], ['2,000 sq ft', 'garden'], ['1,000 sq ft', 'store room']];
// The flight: f photo, a/b where the camera looks at the start and end (-1..1 of the spare picture), p how far it pushes in.
export const flight = [
  { f: 'p10_206', a: [-.7, 0], b: [.7, 0], p: .1, t: 'The ridge', d: 'Our roofs show above the trees of Film City.' },
  { f: 'p10_210', a: [.9, 0], b: [-.6, 0], p: .16, t: 'Over Film City', d: 'Our floors stand inside Dadasaheb Phalke Chitranagari, in Goregaon East.' },
  { f: 'p10_208', a: [-.8, -.9], b: [.8, .7], p: .14, t: 'Above the lot', d: 'Four floors, with a lane running between them.' },
  { f: 'w22', a: [-.6, 0], b: [.35, 0], p: .2, t: 'Approach road', d: 'Follow the blue wall from the road to the gate.' },
  { f: 'w14', a: [.9, 0], b: [-.05, .2], p: .34, t: 'Main gate', d: 'Every production comes in under the same sign.' },
  { f: 'w21', a: [-.9, 0], b: [.3, 0], p: .24, t: 'Studio lane', d: 'A paved lane runs between the floors.' },
  { f: 'w00', a: [-.5, 0], b: [.8, 0], p: .14, t: 'On set', d: 'Crews spill out here when the scene needs daylight.' },
  { f: 'w12', a: [-.7, 0], b: [.3, 0], p: .24, t: 'Covered stage', d: 'Timber floor, steel roof, open to the lane.' },
  { f: 'w05', a: [-.8, 0], b: [.8, 0], p: .16, t: 'The yard', d: 'Open ground with a stage on two sides.' },
  { f: 'p12_224', a: [-.7, .6], b: [.1, -.4], p: .26, t: 'Inside a floor', d: 'The largest floors measure 120 by 100 feet.' },
  { f: 'p13_234', a: [-.8, .5], b: [.8, -.2], p: .18, t: 'Rehearsal hall', d: 'Space to run the number before you shoot it.' },
  { f: 'w24', a: [-.6, 0], b: [.5, 0], p: .16, t: 'Make-up rooms', d: 'Lit mirrors, close to the floors.' },
];
export const meta = {
  '/': ['Frames Production Company | Television and OTT production, Mumbai', 'Frames Production Company makes reality shows, comedy, daily soaps, documentaries, game shows and films for 25+ networks from its own studio lot in Mumbai.', 'drone-film/poster'],
  '/about': ['About us | Frames Production Company', 'Founded in Ladakh in 2011 by Hemant Ruprell and Ranjeet Thakur, Frames is one of India’s premier television and OTT content creation companies.', 'team/ranjeet-thakur'],
  '/shows': ['Shows | Frames Production Company', 'Browse shows by Frames: India’s Best Dancer, Wheel of Fortune, Hip Hop India, The Kapil Sharma Show, Me Honar Superstar and more.', 'shows/ibd5'],
  '/studios': ['Studios at Film City and Udaipur | Frames Production Company', 'Four shooting floors at Film City, Goregaon, and Kalashetra in Udaipur, with rehearsal halls, make-up rooms and stores on site.', 'lot/aerial-roofs'],
  '/culture': ['Culture | Frames Production Company', 'Meet the Framers, the people and the workplace behind Frames Production Company.', 'culture/8894'],
  '/careers': ['Careers | Frames Production Company', 'Think you have it in you to be a Framer? Send your work to careers@frames.net.in.', 'culture/8620'],
  '/contact': ['Contact us | Frames Production Company', 'Talk to Frames about a show, a brand film or a studio floor. Call 022 46038304 or write to contact@frames.net.in.', 'lot/gate-sign'],
};
