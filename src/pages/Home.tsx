import { Link } from "react-router-dom";
import { Search, Edit, HelpCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Home = () => {
  const features = [
    {
      icon: Search,
      title: "Find Your Paper",
      description: "Search research papers by author, name, or problem statement using AI-powered web crawling",
      link: "/find",
      gradient: "from-primary to-secondary",
    },
    {
      icon: Edit,
      title: "Write Your Paper",
      description: "Collaborate in real-time with a powerful rich-text editor designed for academic writing",
      link: "/write",
      gradient: "from-secondary to-accent",
    },
    {
      icon: HelpCircle,
      title: "Know Your Paper",
      description: "Upload and interact with research papers using AI-powered Q&A to understand content deeply",
      link: "/know",
      gradient: "from-accent to-primary",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-6xl mx-auto text-center relative">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Research Made Simple
          </h1>
          <p className="text-xl md:text-2xl text-muted mb-8 max-w-3xl mx-auto">
            Find, write, and understand research papers with AI-powered tools designed for modern researchers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/find">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8">
                Start Finding Papers
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="text-lg px-8 border-primary text-primary hover:bg-primary/10">
                Sign Up Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Everything You Need for Research
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.title} to={feature.link}>
                  <Card className="p-6 h-full bg-card border-border hover:shadow-glow transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="text-background" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted leading-relaxed">{feature.description}</p>
                    <div className="mt-4 flex items-center text-primary group-hover:translate-x-2 transition-transform">
                      <span className="text-sm font-medium">Learn more</span>
                      <ArrowRight size={16} className="ml-1" />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-gradient-surface border-primary/20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Ready to Transform Your Research?
            </h2>
            <p className="text-lg text-muted mb-8">
              Join researchers using AI-powered tools to find, write, and understand papers faster
            </p>
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8">
                Get Started Now
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
