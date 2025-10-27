import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, FileText, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Know = () => {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      toast({
        title: "File uploaded successfully",
        description: `${uploadedFile.name} is ready for analysis`,
      });
    }
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    
    // TODO: Implement AI Q&A with RAG
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "This is a placeholder response. The AI Q&A system will analyze your uploaded document and provide accurate answers based on its content."
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Know Your Paper
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Upload your research paper and ask questions to understand it better using AI-powered analysis
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="p-8 bg-card border-border">
            <h2 className="text-2xl font-semibold mb-6 text-foreground">Upload Your Paper</h2>
            
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={handleFileUpload}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 text-muted mx-auto mb-4" />
                <p className="text-foreground font-medium mb-2">
                  {file ? file.name : "Click to upload or drag and drop"}
                </p>
                <p className="text-sm text-muted">
                  PDF, Word, PPT, or IEEE format
                </p>
              </label>
            </div>

            {file && (
              <div className="mt-6 p-4 bg-surface rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <FileText className="text-primary" size={24} />
                  <div className="flex-1">
                    <p className="text-foreground font-medium">{file.name}</p>
                    <p className="text-sm text-muted">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Q&A Section */}
          <Card className="p-8 bg-card border-border flex flex-col">
            <h2 className="text-2xl font-semibold mb-6 text-foreground">Ask Questions</h2>
            
            <div className="flex-1 mb-4 space-y-4 overflow-y-auto max-h-96">
              {messages.length === 0 ? (
                <div className="text-center text-muted py-8">
                  <p>Upload a paper and start asking questions</p>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg ${
                      msg.role === "user"
                        ? "bg-primary/10 text-foreground ml-8"
                        : "bg-surface text-foreground mr-8"
                    }`}
                  >
                    {msg.content}
                  </div>
                ))
              )}
            </div>

            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask a question about the paper..."
                disabled={!file}
                className="bg-surface border-border"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!file || !input.trim()}
                className="bg-gradient-primary hover:opacity-90"
              >
                <Send size={18} />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Know;
