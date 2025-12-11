import { useState, useRef } from "react";
import { Upload, Image, Video, X, MapPin, Send, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const UploadForm = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/gif", "video/mp4", "video/webm"];
    if (!validTypes.includes(selectedFile.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image (JPG, PNG, GIF) or video (MP4, WebM)",
        variant: "destructive",
      });
      return;
    }
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload evidence of corruption",
        variant: "destructive",
      });
      return;
    }

    if (!caption.trim()) {
      toast({
        title: "Caption required",
        description: "Please describe what the evidence shows",
        variant: "destructive",
      });
      return;
    }

    // Static demo - just show success
    toast({
      title: "Report Submitted!",
      description: "Your anonymous report has been received. Thank you for fighting corruption!",
    });

    // Reset form
    clearFile();
    setCaption("");
    setLocation("");
  };

  const isVideo = file?.type.startsWith("video/");

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Anonymous Notice */}
      <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
        <Shield className="w-5 h-5 text-primary flex-shrink-0" />
        <p className="text-sm text-foreground">
          <span className="font-semibold text-primary">100% Anonymous:</span> Your identity is never recorded or stored. Submit with confidence.
        </p>
      </div>

      {/* File Upload */}
      <div>
        <Label className="text-foreground mb-2 block">Evidence (Image or Video) *</Label>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300",
            dragActive ? "border-primary bg-primary/10" : "border-border hover:border-primary/50",
            preview && "border-solid border-primary"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleChange}
            className="hidden"
          />
          
          {preview ? (
            <div className="relative">
              {isVideo ? (
                <video src={preview} className="max-h-64 mx-auto rounded-lg" controls />
              ) : (
                <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clearFile();
                }}
                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground p-1 rounded-full hover:bg-destructive/90"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-center gap-4">
                <Image className="w-10 h-10 text-muted-foreground" />
                <Video className="w-10 h-10 text-muted-foreground" />
              </div>
              <div>
                <p className="text-foreground font-medium">Drop your evidence here</p>
                <p className="text-sm text-muted-foreground">or click to browse</p>
              </div>
              <p className="text-xs text-muted-foreground">
                Supports: JPG, PNG, GIF, MP4, WebM (Max 50MB)
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Caption */}
      <div>
        <Label htmlFor="caption" className="text-foreground mb-2 block">
          Description *
        </Label>
        <Textarea
          id="caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Describe what this evidence shows. Be specific about the corruption act, people involved (if known), and any other relevant details..."
          className="min-h-[120px] bg-input border-border focus:border-primary resize-none"
          maxLength={500}
        />
        <p className="text-xs text-muted-foreground mt-1 text-right">
          {caption.length}/500
        </p>
      </div>

      {/* Location */}
      <div>
        <Label htmlFor="location" className="text-foreground mb-2 block">
          Location (Optional)
        </Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Kathmandu, Pokhara, Chitwan..."
            className="pl-10 bg-input border-border focus:border-primary"
          />
        </div>
      </div>

      {/* Submit */}
      <Button type="submit" variant="hero" size="xl" className="w-full">
        <Send className="w-5 h-5" />
        Submit Anonymous Report
      </Button>
    </form>
  );
};

export default UploadForm;
