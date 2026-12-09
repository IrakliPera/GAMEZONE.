export interface Game {
  id: number;
  name: string;
  platform: string;
  price: number;
  image: string;
  category: string;
}

export const games: Game[] = [
  {
    id: 1,
    name: "Grand Theft Auto V",
    platform: "PC / PS5 / Xbox",
    price: 29.99,
    image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2lbd.jpg",
    category: "Action",
  },
  {
    id: 2,
    name: "Elden Ring",
    platform: "PC / PS5 / Xbox",
    price: 49.99,
    image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
    category: "RPG",
  },
  {
    id: 3,
    name: "God of War Ragnarök",
    platform: "PC / PS5",
    price: 69.99,
    image: "https://www.pcdome.hu/content/news/159377-400.jpg",
    category: "Adventure",
  },
  {
    id: 4,
    name: "Red Dead Redemption 2",
    platform: "PC / PS4 / Xbox",
    price: 39.99,
    image:
      "https://www.gameshop.qa/wp-content/uploads/2022/04/Red-Dead-Redemption-2.jpg",
    category: "Action",
  },
  {
    id: 5,
    name: "Cyberpunk 2077",
    platform: "PC / PS5 / Xbox",
    price: 39.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/1091500/library_600x900.jpg",
    category: "RPG",
  },
  {
    id: 6,
    name: "Hogwarts Legacy",
    platform: "PC / PS5 / Xbox",
    price: 49.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/990080/library_600x900.jpg",
    category: "Adventure",
  },
  {
    id: 7,
    name: "Baldur's Gate 3",
    platform: "PC / PS5 / Xbox",
    price: 59.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/1086940/library_600x900.jpg",
    category: "RPG",
  },
  {
    id: 8,
    name: "Forza Horizon 5",
    platform: "PC / Xbox",
    price: 49.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/1551360/library_600x900.jpg",
    category: "Racing",
  },
  {
    id: 9,
    name: "Marvel's Spider-Man Remastered",
    platform: "PC / PS5",
    price: 59.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/1817070/library_600x900.jpg",
    category: "Action",
  },
  {
    id: 10,
    name: "Resident Evil 4",
    platform: "PC / PS5 / Xbox",
    price: 39.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/2050650/library_600x900.jpg",
    category: "Horror",
  },
  {
    id: 11,
    name: "The Witcher 3: Wild Hunt",
    platform: "PC / PS5 / Xbox",
    price: 29.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/292030/library_600x900.jpg",
    category: "RPG",
  },
  {
    id: 12,
    name: "Sekiro: Shadows Die Twice",
    platform: "PC / PS4 / Xbox",
    price: 39.99,
    image:
      "https://cdn.akamai.steamstatic.com/steam/apps/814380/library_600x900.jpg",
    category: "Action",
  },
];
