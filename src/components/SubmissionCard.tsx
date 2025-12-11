import { Submission } from "@/types/submission";
import { MapPin, Clock, Image, Video, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SubmissionCardProps {
  submission: Submission;
  onClick?: () => void;
}

const SubmissionCard = ({ submission, onClick }: SubmissionCardProps) => {
  const statusColors = {
    pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
    approved: "bg-green-500/20 text-green-500 border-green-500/30",
    rejected: "bg-destructive/20 text-destructive border-destructive/30",
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group bg-card border border-border rounded-lg overflow-hidden transition-all duration-300",
        "hover:border-primary hover:glow-red-sm cursor-pointer",
        "transform hover:-translate-y-1"
      )}
    >
      {/* Media Preview */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={submission.fileUrl}
          alt="Corruption evidence"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
            {submission.type === "image" ? (
              <Image className="w-3 h-3 mr-1" />
            ) : (
              <Video className="w-3 h-3 mr-1" />
            )}
            {submission.type}
          </Badge>
        </div>

        {/* View Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-primary p-3 rounded-full glow-red">
            <Eye className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Status */}
        <Badge className={cn("mb-2", statusColors[submission.status])}>
          {submission.status.toUpperCase()}
        </Badge>

        {/* Caption */}
        <p className="text-foreground line-clamp-2 mb-3 text-sm">
          {submission.caption}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {submission.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {submission.location}
            </div>
          )}
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(submission.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionCard;
