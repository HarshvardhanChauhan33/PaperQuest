import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Find = () => {
  const navigate = useNavigate();
  const [authorSearch, setAuthorSearch] = useState({ name: "", author: "" });
  const [problemStatement, setProblemStatement] = useState("");

  const handleAuthorSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/results/author", { state: authorSearch });
  };

  const handleProblemSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/results/problem", { state: { problem: problemStatement } });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Find Your Paper
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Search for research papers using AI-powered web crawling. No API limitations - direct access to academic sources.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Search by Author and Paper Name */}
          <Card className="p-8 bg-card border-border shadow-card hover:shadow-glow transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Search className="text-background" size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Search by Author and Paper Name</h2>
            </div>

            <form onSubmit={handleAuthorSearch} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="paper-name">Paper Name</Label>
                <Input
                  id="paper-name"
                  type="text"
                  placeholder="Enter paper name..."
                  value={authorSearch.name}
                  onChange={(e) => setAuthorSearch({ ...authorSearch, name: e.target.value })}
                  required
                  className="bg-surface border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="author-name">Author Name</Label>
                <Input
                  id="author-name"
                  type="text"
                  placeholder="Enter author name..."
                  value={authorSearch.author}
                  onChange={(e) => setAuthorSearch({ ...authorSearch, author: e.target.value })}
                  required
                  className="bg-surface border-border"
                />
              </div>

              <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
                Search Papers
              </Button>
            </form>
          </Card>

          {/* Search by Problem Statement */}
          <Card className="p-8 bg-card border-border shadow-card hover:shadow-glow transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <FileText className="text-background" size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Search by Problem Statement</h2>
            </div>

            <form onSubmit={handleProblemSearch} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="problem-statement">What is your Problem Statement?</Label>
                <textarea
                  id="problem-statement"
                  rows={6}
                  placeholder="Describe the research problem you're trying to solve..."
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
                Find Relevant Papers
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Find;
