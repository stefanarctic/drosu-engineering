import fiestaCourse from "@/assets/poze_concurs_musetesti/IMG_1885.jpg";
import fiestaFront from "@/assets/poze_concurs_musetesti/IMG_1000.jpg";
import fiestaRear from "@/assets/poze_concurs_musetesti/IMG_1605.jpg";
import fiestaStart from "@/assets/poze_concurs_musetesti/IMG_0811.jpg";

export type ProjectCategory = "Stradă" | "Cursă";

export interface CarProject {
  id: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  work: string[];
  images: { src: string; alt: string }[];
}

// Add each modified car here. The homepage section renders this list.
export const PROJECTS: CarProject[] = [
  {
    id: "ford-fiesta-concurs",
    name: "Ford Fiesta",
    category: "Cursă",
    summary:
      "Mașina de concurs a atelierului, cu livrea DROSU Engineering, la urcarea de coastă de la Mușetești.",
    work: [
      "Bară față cu intercooler",
      "Capotă cu priză de aer",
      "Aripi evazate",
      "Livrea de concurs",
    ],
    images: [
      {
        src: fiestaCourse,
        alt: "Ford Fiesta albă DROSU Engineering pe traseul de la Mușetești",
      },
      {
        src: fiestaFront,
        alt: "Fața Ford Fiesta de concurs, cu bară față și capotă aerisită",
      },
      {
        src: fiestaRear,
        alt: "Spatele Ford Fiesta de concurs pe drum de munte",
      },
      {
        src: fiestaStart,
        alt: "Ford Fiesta de concurs la startul urcării de coastă",
      },
    ],
  },
];
