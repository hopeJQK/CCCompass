export type Risk = "Low" | "Medium" | "High";

export type RecCourse = {
  id: string;
  code: string;
  title: string;
  score: number; // 0-100
  risk: Risk;
  units: number;
  professorRating: string;
  note: string;
  meeting: string; // e.g. "MWF 10:00-11:00"
  color: "blue" | "green" | "amber";
};

export type SavedCourse = {
  id: string;
  code: string;
  title: string;
  meeting: string;
  color: "blue" | "green" | "amber";
};