import { useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

const ResultsProblem = () => {
  const location = useLocation();
  const searchData = location.state as { problem: string };
  const [isSearching, setIsSearching] = useState(true);

  useEffect(() => {
    // TODO: Implement AI web crawling for problem-based search
    const timer = setTimeout(() => {
      setIsSearching(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Mock results for demonstration
  const mockResults = [
    {
      title: "Relevant Research Paper Based on Problem",
      authors: "Research Team",
      abstract: "This paper addresses similar problems and provides insights into potential solutions...",
      relevance: 95,
      year: 2024,
      url: "#",
    },
    {
      title: "Another Relevant Study",
      authors: "Academic Group",
      abstract: "A comprehensive study exploring the problem domain with novel approaches...",
      relevance: 88,
      year: 2023,
      url: "#",
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
            Problem-Based Search Results
          </h1>
          <Card className="p-4 bg-surface border-border">
            <p className="text-sm text-muted mb-1">Your Problem Statement:</p>
            <p className="text-foreground">{searchData?.problem}</p>
          </Card>
        </div>

        {isSearching ? (
          <Card className="p-12 bg-card border-border text-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Analyzing Problem Statement
            </h3>
            <p className="text-muted">
              Our AI is finding the most relevant papers for your research problem...
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-muted">Found {mockResults.length} relevant papers</p>
            </div>

            {mockResults.map((paper, index) => (
              <Card key={index} className="p-6 bg-card border-border hover:shadow-glow transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center flex-shrink-0">
                    <FileText className="text-background" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-foreground">
                        {paper.title}
                      </h3>
                      <div className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                        {paper.relevance}% match
                      </div>
                    </div>
                    <p className="text-sm text-muted mb-3">
                      {paper.authors} • {paper.year}
                    </p>
                    <p className="text-foreground leading-relaxed mb-4">
                      {paper.abstract}
                    </p>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      <ExternalLink size={16} className="mr-2" />
                      View Paper
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsProblem;
