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
];
