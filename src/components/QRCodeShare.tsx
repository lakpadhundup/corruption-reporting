import { QRCodeSVG } from "qrcode.react";
import { Share2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const QRCodeShare = () => {
  const [isOpen, setIsOpen] = useState(false);
  const siteUrl = typeof window !== "undefined" ? window.location.origin : "https://bharstachar-khulasa.lovable.app";

  return (
    <>
      {/* Floating QR Button - visible on desktop for sharing to mobile */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-primary text-primary-foreground p-4 rounded-full shadow-lg glow-red hover:scale-110 transition-transform md:flex hidden items-center gap-2"
        aria-label="Share QR Code"
      >
        <Share2 className="w-5 h-5" />
        <span className="text-sm font-medium">QR Code</span>
      </button>

      {/* QR Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-xl p-6 max-w-sm w-full text-center relative animate-scale-in">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="font-display text-2xl mb-2 text-foreground">
              स्क्यान गर्नुहोस्
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Scan to open on mobile
            </p>
            
            <div className="bg-white p-4 rounded-lg inline-block mb-6">
              <QRCodeSVG
                value={siteUrl}
                size={200}
                level="H"
                includeMargin={false}
                fgColor="#000000"
                bgColor="#ffffff"
              />
            </div>
            
            <p className="text-xs text-muted-foreground">
              {siteUrl}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default QRCodeShare;
