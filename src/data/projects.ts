import fiestaCourse from "@/assets/poze_concurs_musetesti/IMG_1885.jpg";
import fiestaFront from "@/assets/poze_concurs_musetesti/IMG_1000.jpg";
import fiestaRear from "@/assets/poze_concurs_musetesti/IMG_1605.jpg";
import fiestaStart from "@/assets/poze_concurs_musetesti/IMG_0811.jpg";

export type ProjectCategory = "Street" | "Race";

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
    category: "Race",
    summary:
      "The workshop race car, in DROSU Engineering livery, at the Mușetești hillclimb.",
    work: [
      "Front bumper with intercooler",
      "Vented bonnet",
      "Flared arches",
      "Race livery",
    ],
    images: [
      {
        src: fiestaCourse,
        alt: "White DROSU Engineering Ford Fiesta on the Mușetești course",
      },
      {
        src: fiestaFront,
        alt: "Front of the race Ford Fiesta, with the front bumper and vented bonnet",
      },
      {
        src: fiestaRear,
        alt: "Rear of the race Ford Fiesta on a mountain road",
      },
      {
        src: fiestaStart,
        alt: "Race Ford Fiesta at the start of the hillclimb",
      },
    ],
  },
];
