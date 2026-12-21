import { StaticImageData } from "next/image";

export interface PathItemTypes {
  id: number;
  title: string;
  description: string;
  icon: StaticImageData;
}
export interface PathCardTypes {
  cardData: PathItemTypes;
}
