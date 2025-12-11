import { Submission } from "@/types/submission";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Image, Video, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface SubmissionModalProps {
  submission: Submission | null;
  open: boolean;
  onClose: () => void;
}

const SubmissionModal = ({ submission, open, onClose }: SubmissionModalProps) => {
  if (!submission) return null;

  const statusColors = {
    pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
    approved: "bg-green-500/20 text-green-500 border-green-500/30",
    rejected: "bg-destructive/20 text-destructive border-destructive/30",
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-foreground flex items-center gap-3">
            Evidence Report
            <Badge className={cn(statusColors[submission.status])}>
              {submission.status.toUpperCase()}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Media */}
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
            {submission.type === "video" ? (
              <video
                src={submission.fileUrl}
                className="w-full h-full object-cover"
                controls
              />
            ) : (
              <img
                src={submission.fileUrl}
                alt="Evidence"
                className="w-full h-full object-cover"
              />
            )}
            
            {/* Type indicator */}
            <div className="absolute top-3 left-3">
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                {submission.type === "image" ? (
                  <Image className="w-3 h-3 mr-1" />
                ) : (
                  <Video className="w-3 h-3 mr-1" />
                )}
                {submission.type.toUpperCase()}
              </Badge>
            </div>
          </div>

          {/* Caption */}
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-foreground leading-relaxed">{submission.caption}</p>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {submission.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{submission.location}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{formatDate(submission.timestamp)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>ID: {submission.id}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubmissionModal;
