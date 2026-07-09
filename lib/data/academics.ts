import type { AcademicStage } from "@/types";

export const academicStages: AcademicStage[] = [
  {
    id: "nursery",
    label: "Nursery",
    range: "Age 3+",
    description:
      "Play-based learning that builds curiosity, motor skills and social confidence.",
  },
  {
    id: "lkg",
    label: "LKG",
    range: "Age 4+",
    description:
      "Early literacy and numeracy introduced through stories, songs and activity.",
  },
  {
    id: "ukg",
    label: "UKG",
    range: "Age 5+",
    description: "Structured foundation building, preparing confidently for Class I.",
  },
  {
    id: "primary",
    label: "Primary",
    range: "Class I – V",
    description:
      "Strong fundamentals in language, mathematics and environmental studies.",
  },
  {
    id: "middle",
    label: "Middle",
    range: "Class VI – VIII",
    description:
      "Subject specialisation begins, with an emphasis on analytical thinking.",
  },
];
