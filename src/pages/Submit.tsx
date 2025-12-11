import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import UploadForm from "@/components/UploadForm";
import { Shield, Eye, Lock } from "lucide-react";

const Submit = () => {
  const features = [
    {
      icon: Shield,
      title: "१००% गोप्य",
      description: "कुनै व्यक्तिगत डाटा संकलन हुँदैन।",
    },
    {
      icon: Lock,
      title: "सुरक्षित अपलोड",
      description: "तपाईंको प्रमाण सुरक्षित छ।",
    },
    {
      icon: Eye,
      title: "टोलीद्वारा समीक्षा",
      description: "प्रकाशन अघि प्रमाणित।",
    },
  ];

  return (
    <>
      <Helmet>
        <title>रिपोर्ट गर्नुहोस् | भ्रष्टाचार खुलासा</title>
        <meta name="description" content="नेपालमा भ्रष्टाचारको गोप्य प्रमाण पेश गर्नुहोस्। तपाईंको पहिचान सुरक्षित छ।" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20 md:pt-24 pb-12 md:pb-16">
          <div className="container mx-auto px-3 md:px-4">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-8 md:mb-12">
                <h1 className="font-display text-3xl sm:text-4xl md:text-6xl text-foreground mb-3 md:mb-4">
                  भ्रष्टाचार <span className="text-gradient">रिपोर्ट</span>
                </h1>
                <p className="text-base md:text-xl text-muted-foreground max-w-xl mx-auto px-4">
                  भ्रष्टाचारको प्रमाण अपलोड गर्नुहोस्। तपाईंको पहिचान गोप्य रहन्छ।
                </p>
              </div>

              {/* Features - Horizontal scroll on mobile */}
              <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-6 mb-8 md:mb-12 overflow-x-auto pb-2 md:overflow-visible -mx-3 px-3 md:mx-0 md:px-0">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-lg p-4 md:p-6 text-center hover:border-primary/50 transition-colors flex-shrink-0 w-[160px] md:w-auto"
                  >
                    <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-2 md:mb-3" />
                    <h3 className="font-semibold text-foreground mb-1 md:mb-2 text-sm md:text-base">{feature.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>

              {/* Form */}
              <div className="bg-card border border-border rounded-xl p-4 md:p-8">
                <UploadForm />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Submit;
