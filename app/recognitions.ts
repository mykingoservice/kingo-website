export const AWARDS_PATH = "/awards-and-recognition/";

type Recognition = {
  kind: "award" | "industry-recognition" | "editorial-mention";
  id: string;
  issuer: string;
  date: string;
  dateLabel: string;
  title: string;
  description: string;
  scope: string;
  sourceUrl: string;
  sourceLabel: string;
};

export const KINGO_RECOGNITIONS: readonly Recognition[] = [
  {
    kind: "award",
    id: "businessrate-splendora-october-2026",
    issuer: "BusinessRate",
    date: "2026-10",
    dateLabel: "October 2026",
    title: "Best HVAC Contractor in Splendora, Texas",
    description:
      "BusinessRate recognized Kingo Services Heating and Cooling in its October 2026 Splendora HVAC Contractor category. Kingo placed first among the three businesses scored in that report, with a 90-day Momentum score of 78 out of 100.",
    scope:
      "This was BusinessRate’s October 2026 ranking, not a Google Maps ranking or a ranking of every HVAC company serving Splendora. The public business report may default to more recent results.",
    sourceUrl: "https://businessrate.com/report/31904309",
    sourceLabel: "View Kingo’s public BusinessRate report",
  },
];

export const KINGO_AWARD_LABELS = KINGO_RECOGNITIONS.filter(
  (recognition) => recognition.kind === "award",
).map((recognition) => `${recognition.title}, ${recognition.issuer}, ${recognition.dateLabel}`);
