import { Link } from "react-router-dom";
import { Upload, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-protest.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20 md:pt-24 text-center">
        {/* Main Heading */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-wider mb-3 md:mb-4 fade-up">
          <span className="text-foreground">भ्रष्टाचार</span>
          <br />
          <span className="text-gradient glitch">खुलासा</span>
        </h1>

        {/* English subtitle */}
        <p className="text-lg md:text-xl text-primary font-semibold mb-4 fade-up" style={{ animationDelay: "0.1s" }}>
          BHARSTACHAR KHULASA
        </p>

        {/* Subtitle */}
        <p className="text-base md:text-xl text-muted-foreground max-w-xl mx-auto mb-6 md:mb-8 px-4 fade-up" style={{ animationDelay: "0.2s" }}>
          नेपालको GenZ भ्रष्टाचार विरुद्धको आन्दोलन। तपाईंको पहिचान{" "}
          <span className="text-primary font-semibold">गोप्य</span> रहन्छ।
        </p>

        {/* CTA Buttons - Stack on mobile */}
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 justify-center items-center px-4 fade-up" style={{ animationDelay: "0.4s" }}>
          <Link to="/submit" className="w-full sm:w-auto">
            <Button variant="hero" size="xl" className="pulse-red w-full sm:w-auto">
              <Upload className="w-5 h-5" />
              रिपोर्ट गर्नुहोस्
            </Button>
          </Link>
          <Link to="/admin" className="w-full sm:w-auto">
            <Button variant="outline" size="xl" className="w-full sm:w-auto">
              <Eye className="w-5 h-5" />
              रिपोर्टहरू हेर्नुहोस्
            </Button>
          </Link>
        </div>

        {/* Stats - Responsive grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-3xl mx-auto px-4 fade-up" style={{ animationDelay: "0.6s" }}>
          <div className="text-center">
            <div className="font-display text-2xl sm:text-3xl md:text-5xl text-primary">100%</div>
            <div className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wider">गोप्य</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl sm:text-3xl md:text-5xl text-primary">24/7</div>
            <div className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wider">खुला</div>
          </div>
          <div className="text-center">
            <div className="font-display text-2xl sm:text-3xl md:text-5xl text-primary">∞</div>
            <div className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wider">प्रभाव</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - hidden on mobile */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
