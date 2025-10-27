import { useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

const ResultsAuthor = () => {
  const location = useLocation();
  const searchData = location.state as { name: string; author: string };
  const [isSearching, setIsSearching] = useState(true);

  useEffect(() => {
    // TODO: Implement AI web crawling for paper search
    const timer = setTimeout(() => {
      setIsSearching(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Mock results for demonstration
  const mockResults = [
    {
      title: "Sample Research Paper 1",
      authors: searchData?.author || "Unknown Author",
      abstract: "This is a sample abstract demonstrating how search results will appear...",
      year: 2024,
      url: "#",
    },
    {
      title: "Sample Research Paper 2", 
      authors: searchData?.author || "Unknown Author",
      abstract: "Another example of how research papers will be displayed in results...",
      year: 2023,
      url: "#",
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
            Search Results
          </h1>
          <div className="text-muted space-y-1">
            <p>Paper: <span className="text-foreground font-medium">{searchData?.name}</span></p>
            <p>Author: <span className="text-foreground font-medium">{searchData?.author}</span></p>
          </div>
        </div>

        {isSearching ? (
          <Card className="p-12 bg-card border-border text-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Searching Academic Sources
            </h3>
            <p className="text-muted">
              Our AI agent is crawling multiple sources to find relevant papers...
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-muted">Found {mockResults.length} papers</p>
            </div>

            {mockResults.map((paper, index) => (
              <Card key={index} className="p-6 bg-card border-border hover:shadow-glow transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                    <FileText className="text-background" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {paper.title}
                    </h3>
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

export default ResultsAuthor;
