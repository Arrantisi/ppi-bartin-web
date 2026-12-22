export type TKabinetSocialPlatform =
  | "instagram"
  | "linkedin"
  | "github"
  | "website";

export type TKabinetEducation = {
  level: "SD" | "SMP" | "SMA" | "Universitas" | string;
  institution: string;
  period: string;
  detail?: string;
};

export type TKabinetExperience = {
  title: string;
  organization: string;
  period: string;
  description: string;
};

export type TKabinetSocial = {
  platform: TKabinetSocialPlatform;
  label: string;
  url: string;
};

export type TKabinetMember = {
  slug: string;
  name: string;
  role: string;
  divisionSlug: string;
  avatarUrl?: string;
  major: string;
  batch: string;
  bio: string;
  education: TKabinetEducation[];
  contributions: string[];
  experiences: TKabinetExperience[];
  skills: string[];
  socials: TKabinetSocial[];
};

export type TKabinetDivision = {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  order: number;
  members: TKabinetMember[];
};

export type TKabinetMemberDetail = {
  member: TKabinetMember;
  division: TKabinetDivision;
  peers: TKabinetMember[];
  period: string;
};

export type TKabinetSummary = {
  cabinetName: string;
  period: string;
  totalDivisions: number;
  totalMembers: number;
};
