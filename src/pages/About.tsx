import { Card } from "@/components/ui/card";
import { Search, Edit, HelpCircle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            About Find & Write
          </h1>
          <p className="text-lg text-muted">
            Empowering researchers with AI-powered tools for modern academic work
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-8 bg-card border-border">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">Our Mission</h2>
            <p className="text-foreground leading-relaxed">
              Find & Write is dedicated to revolutionizing the research process by combining cutting-edge
              AI technology with intuitive tools. We believe that finding, writing, and understanding
              research papers should be accessible, efficient, and collaborative.
            </p>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 bg-card border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                <Search className="text-background" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Smart Discovery</h3>
              <p className="text-muted text-sm">
                AI-powered web crawling finds relevant papers without API limitations
              </p>
            </Card>

            <Card className="p-6 bg-card border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-4">
                <Edit className="text-background" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Collaborative Writing</h3>
              <p className="text-muted text-sm">
                Real-time editing with powerful tools designed for academic papers
              </p>
            </Card>

            <Card className="p-6 bg-card border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="text-background" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Deep Understanding</h3>
              <p className="text-muted text-sm">
                AI-powered Q&A helps you understand complex research papers
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-gradient-surface border-primary/20">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">Why Choose Us?</h2>
            <ul className="space-y-3 text-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>No API limitations - Direct access to academic sources through intelligent web crawling</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Real-time collaboration with researchers worldwide</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>AI-powered document understanding with natural language Q&A</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Comprehensive export options for different research paper formats</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
