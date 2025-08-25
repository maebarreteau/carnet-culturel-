export type EntryType = "Livre" | "Film" | "Musique" | "Expo" | "Jeu de société" | "Série" | "Jeu vidéo" | "Autres";

export interface Entry {
  id: number;
  title: string;
  type: EntryType;
  note: number;
  comment?: string;
  date: string; 
  image?: string;
}
