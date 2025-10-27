import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Clock, Users } from "lucide-react";

const Dashboard = () => {
  // Mock data
  const searchHistory = [
    { title: "Machine Learning in Healthcare", date: "2024-01-15", type: "author" },
    { title: "Quantum Computing Applications", date: "2024-01-14", type: "problem" },
  ];

  const uploadHistory = [
    { title: "Neural Networks Research.pdf", date: "2024-01-13", questions: 5 },
    { title: "AI Ethics Study.docx", date: "2024-01-12", questions: 3 },
  ];

  const users = [
    { email: "user1@example.com", joined: "2024-01-10", papers: 12 },
    { email: "user2@example.com", joined: "2024-01-11", papers: 8 },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Dashboard</h1>

        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-6">
            {/* Search History */}
            <Card className="p-6 bg-card border-border">
              <h2 className="text-2xl font-semibold mb-4 text-foreground flex items-center gap-2">
                <FileText size={24} className="text-primary" />
                Paper Searches
              </h2>
              <div className="space-y-3">
                {searchHistory.map((item, idx) => (
                  <div key={idx} className="p-4 bg-surface rounded-lg border border-border">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted mt-1">
                          Search type: {item.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <Clock size={14} />
                        {item.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Upload History */}
            <Card className="p-6 bg-card border-border">
              <h2 className="text-2xl font-semibold mb-4 text-foreground flex items-center gap-2">
                <FileText size={24} className="text-secondary" />
                Uploaded Papers
              </h2>
              <div className="space-y-3">
                {uploadHistory.map((item, idx) => (
                  <div key={idx} className="p-4 bg-surface rounded-lg border border-border">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted mt-1">
                          {item.questions} questions asked
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <Clock size={14} />
                        {item.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="admin">
            <Card className="p-6 bg-card border-border">
              <h2 className="text-2xl font-semibold mb-4 text-foreground flex items-center gap-2">
                <Users size={24} className="text-accent" />
                Registered Users
              </h2>
              <p className="text-muted mb-6">Admin access only</p>
              <div className="space-y-3">
                {users.map((user, idx) => (
                  <div key={idx} className="p-4 bg-surface rounded-lg border border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{user.email}</h3>
                        <p className="text-sm text-muted mt-1">
                          Joined: {user.joined}
                        </p>
                      </div>
                      <div className="text-sm text-muted">
                        {user.papers} papers searched
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
