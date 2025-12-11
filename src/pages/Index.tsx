import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SubmissionGallery from "@/components/SubmissionGallery";
import SubmissionModal from "@/components/SubmissionModal";
import { mockSubmissions } from "@/data/mockSubmissions";
import { Submission } from "@/types/submission";
import { Skull, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  
  // Show only approved submissions on public page
  const approvedSubmissions = mockSubmissions.filter(s => s.status === "approved");

  return (
    <>
      <Helmet>
        <title>Corruption Busters Nepal | GenZ Movement Against Corruption</title>
        <meta name="description" content="Nepal's GenZ movement against corruption. Submit anonymous evidence of corrupt activities. Together we expose the truth." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero */}
        <HeroSection />

        {/* Recent Reports Section */}
        <section className="py-20 bg-gradient-to-b from-background to-card">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <Skull className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-medium">RECENT EXPOSURES</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                THE CORRUPTION FILES
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Evidence submitted by brave citizens fighting for transparency
              </p>
            </div>

            {/* Gallery */}
            <SubmissionGallery 
              submissions={approvedSubmissions.slice(0, 4)} 
              onSelect={setSelectedSubmission}
            />

            {/* View All Button */}
            {approvedSubmissions.length > 4 && (
              <div className="text-center mt-12">
                <Link to="/admin">
                  <Button variant="outline" size="lg">
                    View All Reports
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl md:text-6xl text-foreground mb-6">
                WITNESSED CORRUPTION?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Your evidence could change Nepal. Submit anonymously and safely.
              </p>
              <Link to="/submit">
                <Button variant="hero" size="xl" className="pulse-red">
                  Report Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © 2025 Corruption Busters Nepal. GenZ Revolution.
              </p>
              <p className="text-sm text-muted-foreground">
                Fight corruption. Stay anonymous. Change Nepal.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Modal */}
      <SubmissionModal
        submission={selectedSubmission}
        open={!!selectedSubmission}
        onClose={() => setSelectedSubmission(null)}
      />
    </>
  );
};

export default Index;
