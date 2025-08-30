import { SideBarOption } from "@/types/types";

export const sideBarOptions: SideBarOption[] = [
  "Home",
  "Stages & Checklist",
  "Upload Docs",
  "Preferred Vendors",
  "Tech Stack",
  "Targets",
  "Zee Sales Targets",
  "MAI Settings",
  "Pending Questions",
];

export type FileType = "pdf" | "doc" | "docx" | "mp4" | "jpg" | "aep" | "mp3";
export type DocType = "legal" | "vendor" | "financial" | "technology";
export type StageType = "Full" | "Onboarding" | "Franchisee" | "Prospect";

export interface FileItem {
  id: number;
  title: string;
  type: FileType;
  size: string;
  doctype: DocType;
  stage: StageType;
  Ai: boolean;
  dashinc: boolean;
}

export const files: FileItem[] = [
  {
    id: Date.now(),
    title: "Tech requirements.pdf",
    type: "pdf",
    size: "200 KB",
    doctype: "legal",
    stage: "Full",
    Ai: true,
    dashinc: true,
  },
  {
    id: Date.now(),
    title: "Dashboard screenshot.jpg",
    type: "pdf",
    size: "700 KB",
    doctype: "vendor",
    stage: "Onboarding",
    Ai: true,
    dashinc: true,
  },
  {
    id: Date.now(),
    title: "Dashboard prototype recording.mp4",
    type: "doc",
    size: "16 MB",
    doctype: "technology",
    stage: "Franchisee",
    Ai: false,
    dashinc: true,
  },
  {
    id: Date.now(),
    title: "Financial Overview",
    type: "doc",
    size: "4 MB",
    doctype: "financial",
    stage: "Prospect",
    Ai: true,
    dashinc: true,
  },
  {
    id: Date.now(),
    title: "UX Design Guidelines.docx",
    type: "doc",
    size: "400 KB",
    doctype: "legal",
    stage: "Onboarding",
    Ai: true,
    dashinc: false,
  },
  {
    id: Date.now(),
    title: "Dashboard interaction.aep",
    type: "pdf",
    size: "12 MB",
    doctype: "legal",
    stage: "Onboarding",
    Ai: true,
    dashinc: true,
  },
  {
    id: Date.now(),
    title: "Briefing call recording.mp3",
    type: "pdf",
    size: "18 MB",
    doctype: "financial",
    stage: "Prospect",
    Ai: false,
    dashinc: false,
  },
];
