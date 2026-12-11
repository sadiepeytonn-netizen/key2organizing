// Stock photos (Unsplash license: free to use, no attribution required), served from
// Unsplash's image CDN at the size each spot needs. Swap any of these for Vicki's own
// before-and-after photos when she sends them.
const u = id => (w = 1200, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=${w >= 2000 ? 82 : 72}&w=${w}${h ? `&h=${h}` : ''}`

// Photos stored with the site (supplied for Vicki's site).
const local = name => (w = 1200) => `/images/${name}-${w <= 800 ? 800 : 1600}.webp`

export const img = {
  farmhouseKitchen: local('farmhouse-kitchen'),
  greenCloset: local('green-closet'),
  burgundyCloset: local('burgundy-closet'),
  walkInPantry: local('walk-in-pantry'),
  navyOffice: local('navy-library-office'),
  livingRoomWindows: local('living-room-windows'),
  homeExterior: u('photo-1613977257592-4871e5fcd7c4'),
  homeMountain: u('photo-1767634854859-db8255389e64'),
  livingFireplace: u('photo-1598928506311-c55ded91a20c'),
  livingBright: u('photo-1600210491892-03d54c0aaf87'),
  livingWindow: u('photo-1583847268964-b28dc8f51f92'),
  kitchenIsland: u('photo-1638886043487-72d203fa66b6'),
  kitchenGreen: u('photo-1652918320907-f9ec8623ab30'),
  kitchenFarmhouse: u('photo-1628797285815-453c1d0d21e3'),
  kitchenFarmBlue: u('photo-1766590119649-ccc1026f20aa'),
  kitchenBlueSink: u('photo-1755272853203-1469840c4c60'),
  livingWoodWindows: u('photo-1774199679021-db3b421867c3'),
  guestBedroom: u('photo-1621215052063-6ed29c948b31'),
  kitchenDrawer: u('photo-1678108429557-546cf9a84c35'),
  kidsBright: u('photo-1505692795793-20f543407193'),
  kidsCanopy: u('photo-1763478958800-3a2a6321f645'),
  kitchenMarble: u('photo-1683629357963-adf2b1fa9ad9'),
  pantryWhite: u('photo-1668911491507-be365acf69ee'),
  pantryJars: u('photo-1645567454567-901dc409551b'),
  closetMirror: u('photo-1672137233327-37b0c1049e77'),
  closetWood: u('photo-1640357154220-9775b0f31dec'),
  bedroomChandelier: u('photo-1616594039964-ae9021a400a0'),
  kidsBedroom: u('photo-1723359724788-677dca927b8d'),
  kidsBedroomPink: u('photo-1697162103256-dad37889d979'),
  bedroomTufted: u('photo-1505693416388-ac5ce068fe85'),
  officeGreen: u('photo-1600494603989-9650cf6ddd3d'),
  officeShelf: u('photo-1697807665472-908cfe732b8e'),
  movingBoxes: u('photo-1758523670991-ee93bc48d81d'),
  movingCouple: u('photo-1758523671893-0ba21cf4260f'),
}
