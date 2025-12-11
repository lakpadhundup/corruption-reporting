import { Submission } from "@/types/submission";
import SubmissionCard from "./SubmissionCard";
import { FileWarning } from "lucide-react";

interface SubmissionGalleryProps {
  submissions: Submission[];
  onSelect?: (submission: Submission) => void;
}

const SubmissionGallery = ({ submissions, onSelect }: SubmissionGalleryProps) => {
  if (submissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <FileWarning className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="font-display text-2xl text-foreground mb-2">No Reports Yet</h3>
        <p className="text-muted-foreground">Be the first to expose corruption!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {submissions.map((submission, index) => (
        <div
          key={submission.id}
          className="fade-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <SubmissionCard
            submission={submission}
            onClick={() => onSelect?.(submission)}
          />
        </div>
      ))}
    </div>
  );
};

export default SubmissionGallery;
