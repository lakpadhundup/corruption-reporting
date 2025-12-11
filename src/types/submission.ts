export interface Submission {
  id: string;
  type: "image" | "video";
  fileUrl: string;
  caption: string;
  location?: string;
  timestamp: Date;
  status: "pending" | "approved" | "rejected";
}
