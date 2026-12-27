export type PublicEventCategory = "event" | "announcement" | "workshop" | "notice";

export interface PublicDepartmentItem {
  id: string;
  name: string;
  code: string;
  status: "pilot" | "planned";
  summary: string;
  focusAreas: readonly string[];
  isPlaceholder: true;
}

export interface PublicProgrammeItem {
  id: string;
  title: string;
  level: string;
  durationLabel: string;
  departmentCode: string;
  status: "pilot_placeholder" | "future_phase";
  summary: string;
  highlights: readonly string[];
}

export interface DemoSemesterOutline {
  semester: number;
  label: string;
  theme: string;
  sampleTopics: readonly string[];
}

export interface FictionalFacultyProfile {
  id: string;
  displayLabel: string;
  roleTitle: string;
  departmentName: string;
  specialization: string;
  availabilityLabel: string;
  demoEmail: string;
  avatarInitials: string;
  isFictional: true;
}

export interface PublicEventItem {
  id: string;
  title: string;
  category: PublicEventCategory;
  dateLabel: string;
  locationLabel: string;
  departmentLabel: string;
  summary: string;
  isDemoContent: true;
}
