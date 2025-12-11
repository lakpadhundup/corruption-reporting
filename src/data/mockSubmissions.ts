import { Submission } from "@/types/submission";

export const mockSubmissions: Submission[] = [
  {
    id: "1",
    type: "image",
    fileUrl: "https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=800",
    caption: "Government official caught accepting bribe at Singha Durbar. This is unacceptable!",
    location: "Kathmandu",
    timestamp: new Date("2025-12-10T14:30:00"),
    status: "approved",
  },
  {
    id: "2",
    type: "image",
    fileUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
    caption: "Forged documents found in municipality office. Evidence of systematic fraud.",
    location: "Pokhara",
    timestamp: new Date("2025-12-09T10:15:00"),
    status: "pending",
  },
  {
    id: "3",
    type: "image",
    fileUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800",
    caption: "Illegal land grabbing by local politicians. Multiple families displaced.",
    location: "Chitwan",
    timestamp: new Date("2025-12-08T16:45:00"),
    status: "approved",
  },
  {
    id: "4",
    type: "image",
    fileUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    caption: "Overpriced government contract documents exposed. Public money wasted.",
    location: "Biratnagar",
    timestamp: new Date("2025-12-07T09:20:00"),
    status: "pending",
  },
  {
    id: "5",
    type: "image",
    fileUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    caption: "Construction materials for public road project being diverted for private use.",
    location: "Butwal",
    timestamp: new Date("2025-12-06T11:00:00"),
    status: "rejected",
  },
];
