import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import SubmissionGallery from "@/components/SubmissionGallery";
import SubmissionModal from "@/components/SubmissionModal";
import { mockSubmissions } from "@/data/mockSubmissions";
import { Submission } from "@/types/submission";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Filter, 
  CheckCircle, 
  Clock, 
  XCircle,
  LayoutGrid,
  List,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type FilterStatus = "all" | "pending" | "approved" | "rejected";

const Admin = () => {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSubmissions = mockSubmissions.filter(submission => {
    const matchesFilter = filter === "all" || submission.status === filter;
    const matchesSearch = submission.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          submission.location?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: mockSubmissions.length,
    pending: mockSubmissions.filter(s => s.status === "pending").length,
    approved: mockSubmissions.filter(s => s.status === "approved").length,
    rejected: mockSubmissions.filter(s => s.status === "rejected").length,
  };

  const filterButtons: { status: FilterStatus; label: string; icon: React.ElementType; color: string }[] = [
    { status: "all", label: "All", icon: LayoutGrid, color: "text-foreground" },
    { status: "pending", label: "Pending", icon: Clock, color: "text-yellow-500" },
    { status: "approved", label: "Approved", icon: CheckCircle, color: "text-green-500" },
    { status: "rejected", label: "Rejected", icon: XCircle, color: "text-destructive" },
  ];

  return (
    <>
      <Helmet>
        <title>एडमिन ड्यासबोर्ड | भ्रष्टाचार खुलासा</title>
        <meta name="description" content="भ्रष्टाचार रिपोर्टहरू व्यवस्थापन गर्नुहोस्। समीक्षा, स्वीकृत वा अस्वीकार गर्नुहोस्।" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20 md:pt-24 pb-12 md:pb-16">
          <div className="container mx-auto px-3 md:px-4">
            {/* Header */}
            <div className="mb-6 md:mb-8">
              <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                <Shield className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                <h1 className="font-display text-2xl sm:text-3xl md:text-5xl text-foreground">
                  एडमिन ड्यासबोर्ड
                </h1>
              </div>
              <p className="text-sm md:text-base text-muted-foreground">
                नागरिकहरूले पेश गरेका रिपोर्टहरू समीक्षा गर्नुहोस्
              </p>
            </div>

            {/* Stats - 2x2 grid on mobile */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="bg-card border border-border rounded-lg p-3 md:p-4">
                <div className="text-2xl md:text-3xl font-display text-foreground">{stats.total}</div>
                <div className="text-xs md:text-sm text-muted-foreground">जम्मा</div>
              </div>
              <div className="bg-card border border-yellow-500/20 rounded-lg p-3 md:p-4">
                <div className="text-2xl md:text-3xl font-display text-yellow-500">{stats.pending}</div>
                <div className="text-xs md:text-sm text-muted-foreground">पेन्डिङ</div>
              </div>
              <div className="bg-card border border-green-500/20 rounded-lg p-3 md:p-4">
                <div className="text-2xl md:text-3xl font-display text-green-500">{stats.approved}</div>
                <div className="text-xs md:text-sm text-muted-foreground">स्वीकृत</div>
              </div>
              <div className="bg-card border border-destructive/20 rounded-lg p-3 md:p-4">
                <div className="text-2xl md:text-3xl font-display text-destructive">{stats.rejected}</div>
                <div className="text-xs md:text-sm text-muted-foreground">अस्वीकृत</div>
              </div>
            </div>

            {/* Filters & Search - Stack on mobile */}
            <div className="flex flex-col gap-3 md:flex-row md:gap-4 mb-6 md:mb-8">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="खोज्नुहोस्..."
                  className="pl-10 bg-card border-border"
                />
              </div>

              {/* Filter Buttons - Horizontal scroll on mobile */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:overflow-visible md:pb-0">
                <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                {filterButtons.map(({ status, label, icon: Icon, color }) => (
                  <Button
                    key={status}
                    variant={filter === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter(status)}
                    className={cn(
                      "flex-shrink-0 text-xs md:text-sm",
                      filter === status && status !== "all" && "bg-secondary"
                    )}
                  >
                    <Icon className={cn("w-3 h-3 md:w-4 md:h-4 mr-1", filter === status ? "" : color)} />
                    <span className="hidden sm:inline">{label}</span>
                    {status !== "all" && (
                      <Badge variant="secondary" className="ml-1 md:ml-2 text-[10px] md:text-xs">
                        {stats[status]}
                      </Badge>
                    )}
                  </Button>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <SubmissionGallery
              submissions={filteredSubmissions}
              onSelect={setSelectedSubmission}
            />

            {/* Empty State */}
            {filteredSubmissions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No reports match your criteria</p>
              </div>
            )}
          </div>
        </main>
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

export default Admin;
