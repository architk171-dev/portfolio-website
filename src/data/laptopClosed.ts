// Paste a Spotify share link here to show the song tile. While it is empty the tile is hidden.
export const spotifyUrl = "https://open.spotify.com/track/6XQHlsNu6so4PdglFkJQRJ";
// YouTube takes priority over Spotify when set. Add "?start=SECONDS" via youtubeStart.
export const youtubeUrl = "https://www.youtube.com/watch?v=cZAw8qxn0ZE";
export const youtubeStart = 0;
export const spotifyNote = "A reminder to keep moving toward my goals, at work and in life.";

export type Tile = {
  id: string;
  ratio: string;
  tag: string;
  title: string;
  text: string;
  chips?: string[];
  media:
    | { kind: "video"; src: string; poster: string }
    | { kind: "image"; src: string }
    | { kind: "carousel"; srcs: string[] };
};

export const tiles: Tile[] = [
  {
    id: "united",
    ratio: "4 / 5",
    tag: "Football",
    title: "Red Devils since 2013",
    text: "A Manchester United supporter since 2013 and an active member of the Delhi United Supporters Club. I attended the club's season opener live.",
    media: { kind: "video", src: "/closed/united.mp4", poster: "/closed/united-poster.webp" },
  },
  {
    id: "sneakers",
    ratio: "4 / 5",
    tag: "Street wear",
    title: "Sneakers and hype",
    text: "Into streetwear and sneaker culture. I interned at CrepDogCrew before its stores opened, built a personal collection and sourced sneakers for a few celebrities.",
    media: { kind: "video", src: "/closed/sneakers.mp4", poster: "/closed/sneakers-poster.webp" },
  },
  {
    id: "trek",
    ratio: "3 / 4",
    tag: "Trekking",
    title: "Himachal on foot",
    text: "I trek regularly and have covered several routes across Himachal Pradesh.",
    chips: ["Hampta Pass", "Triund", "Kheerganga", "Jalori Pass", "and more"],
    media: { kind: "image", src: "/closed/trek.webp" },
  },
  {
    id: "coco",
    ratio: "1 / 1",
    tag: "Dog lover",
    title: "Coco",
    text: "We adopted Coco when she was two months old. She has been a much-loved part of the family ever since, and the reason home feels like home.",
    media: { kind: "video", src: "/closed/coco.mp4", poster: "/closed/coco-poster.webp" },
  },
  {
    id: "cocktails",
    ratio: "4 / 5",
    tag: "Cocktails",
    title: "Shaken, not rushed",
    text: "I enjoy mixology, and bartending part-time remains a long-standing goal.",
    media: { kind: "carousel", srcs: ["/closed/cocktail-1.webp", "/closed/cocktail-2.webp"] },
  },
];
