import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, MessageSquare, Send, Paperclip, X } from "lucide-react";
import { RichTextEditor } from "@/components/RichTextEditor";
import { supabase } from "@/integrations/supabase/client"; // Assuming supabase client is set up
import { useToast } from "@/components/ui/use-toast";

// --- Types ---
// Define a type for chat messages (adjust based on your Supabase table)
type ChatMessage = {
  id: string;
  user_id: string; // ID of the user who sent the message
  content: string; // Text content or image URL
  created_at: string; // Timestamp
  is_image?: boolean; // Flag to check if content is an image URL
  // Add user name or email if needed, fetched via user_id relationship
  sender_email?: string; // Example: Add sender's email
};


// --- Component ---
const Write = () => {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null); // Store current user ID
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // --- Supabase/Backend Integration Placeholders ---

  // 1. Get Current User ID (Replace with your actual auth logic)
  useEffect(() => {
    const checkUser = async () => {
        // Example: Fetch user session from Supabase Auth
        // const { data: { session } } = await supabase.auth.getSession();
        // if (session?.user) {
        //     setCurrentUserId(session.user.id);
        // } else {
        //     console.error("User not logged in");
        //     // Handle redirect or show login message
        // }

        // --- Placeholder ---
        // For testing without full auth, you can set a dummy ID
        setCurrentUserId("dummy-user-123");
        // --- End Placeholder ---
    };
    checkUser();
  }, []);


  // 2. Fetch Initial Messages (Replace with Supabase DB call)
  useEffect(() => {
    if (!currentUserId) return; // Don't fetch if no user

    const fetchMessages = async () => {
        setIsLoading(true);
        // --- Placeholder ---
        // Example: Fetch messages from a 'chat_messages' table, ordered by creation time
        // const { data, error } = await supabase
        //     .from('chat_messages')
        //     .select('*') // Adjust columns as needed, maybe fetch sender email via join
        //     .order('created_at', { ascending: true });

        // if (error) {
        //     console.error("Error fetching messages:", error);
        //     toast({ title: "Error", description: "Could not load chat messages.", variant: "destructive" });
        // } else {
        //     setMessages(data || []);
        // }
         // --- Mock Data ---
         setMessages([
             {id: '1', user_id: 'other-user', content: 'Hey! How is the paper going?', created_at: new Date().toISOString(), sender_email: 'collaborator@example.com'},
             {id: '2', user_id: 'dummy-user-123', content: 'Going well, working on the methodology section.', created_at: new Date().toISOString(), sender_email: 'you@example.com'},
         ]);
        // --- End Mock Data ---

        setIsLoading(false);
    };

    fetchMessages();
  }, [currentUserId, toast]); // Re-fetch if user changes

  // 3. Listen for Real-time Updates (Replace with Supabase Realtime subscription)
  useEffect(() => {
    if (!currentUserId) return;

    // --- Placeholder ---
    // Example: Subscribe to new messages in the 'chat_messages' table
    // const channel = supabase
    //   .channel('chat_messages_channel')
    //   .on<ChatMessage>(
    //     'postgres_changes',
    //     { event: 'INSERT', schema: 'public', table: 'chat_messages' },
    //     (payload) => {
    //       console.log('New message received!', payload.new);
    //       // Add sender info if needed before adding to state
    //       setMessages((prevMessages) => [...prevMessages, payload.new]);
    //     }
    //   )
    //   .subscribe();

    // // Cleanup subscription on component unmount
    // return () => {
    //   supabase.removeChannel(channel);
    // };
    // --- End Placeholder ---

  }, [currentUserId]); // Re-subscribe if user changes


   // 4. Send Message (Replace with Supabase DB insert)
   const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentUserId) return;

    const messageContent = newMessage.trim();
    setNewMessage(""); // Clear input immediately

    // --- Placeholder ---
    // Optimistically add message to UI
     const optimisticMessage: ChatMessage = {
       id: `temp-${Date.now()}`, // Temporary ID
       user_id: currentUserId,
       content: messageContent,
       created_at: new Date().toISOString(),
       sender_email: 'you@example.com' // Placeholder email
     };
     setMessages(prev => [...prev, optimisticMessage]);

    // Example: Insert message into 'chat_messages' table
    // const { error } = await supabase
    //   .from('chat_messages')
    //   .insert({ user_id: currentUserId, content: messageContent });

    // if (error) {
    //   console.error("Error sending message:", error);
    //   toast({ title: "Error", description: "Could not send message.", variant: "destructive" });
    //   // Remove optimistic message on error
    //   setMessages(prev => prev.filter(msg => msg.id !== optimisticMessage.id));
    // } else {
    //     // Message sent successfully, Realtime listener should update the state
    //     // If not using realtime for own messages, update the temp ID here or refetch
    // }
     // Simulate backend delay for mock
     await new Promise(resolve => setTimeout(resolve, 500));
    // --- End Placeholder ---
  };

  // 5. Handle Image Upload (Replace with Supabase Storage upload)
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0 || !currentUserId) {
        return;
    }

    const file = event.target.files[0];
    event.target.value = ''; // Reset file input

    // --- Placeholder ---
    toast({ title: "Uploading...", description: file.name });
    setIsLoading(true);

    // Example: Upload image to Supabase Storage
    // const filePath = `chat_images/${currentUserId}/${Date.now()}_${file.name}`;
    // const { data: uploadData, error: uploadError } = await supabase
    //     .storage
    //     .from('your_chat_bucket_name') // Replace with your bucket name
    //     .upload(filePath, file);

    // if (uploadError) {
    //     console.error("Error uploading image:", uploadError);
    //     toast({ title: "Upload Failed", description: uploadError.message, variant: "destructive" });
    //     setIsLoading(false);
    //     return;
    // }

    // // Get public URL (or signed URL depending on your bucket policy)
    // const { data: urlData } = supabase
    //     .storage
    //     .from('your_chat_bucket_name')
    //     .getPublicUrl(filePath);

    // const imageUrl = urlData?.publicUrl;

    // if (!imageUrl) {
    //      console.error("Could not get image URL");
    //      toast({ title: "Error", description: "Could not get image URL.", variant: "destructive" });
    //      setIsLoading(false);
    //      return;
    // }

    // // Now send the image URL as a chat message
    // const { error: messageError } = await supabase
    //   .from('chat_messages')
    //   .insert({ user_id: currentUserId, content: imageUrl, is_image: true });

    // if (messageError) {
    //   console.error("Error sending image message:", messageError);
    //   toast({ title: "Error", description: "Could not send image message.", variant: "destructive" });
    // } else {
    //      toast({ title: "Image Sent!", description: file.name });
    // }

    // --- Mock Upload ---
     await new Promise(resolve => setTimeout(resolve, 1500));
     const mockImageUrl = `https://placehold.co/300x200/orange/white?text=Image_${file.name.substring(0,5)}`;
     const optimisticImageMessage: ChatMessage = {
         id: `temp-img-${Date.now()}`,
         user_id: currentUserId,
         content: mockImageUrl,
         created_at: new Date().toISOString(),
         is_image: true,
         sender_email: 'you@example.com'
     };
     setMessages(prev => [...prev, optimisticImageMessage]);
     toast({ title: "Image Sent!", description: file.name });
    // --- End Mock Upload ---

    setIsLoading(false);
    // --- End Placeholder ---
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  // --- Render ---
  return (
    <div className="min-h-screen py-8 px-4 relative"> {/* Added relative positioning */}
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Write Your Paper</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="border-border">
              <Download size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Rich Text Editor */}
        <RichTextEditor />

        {/* Chat Panel - Absolutely positioned */}
        {showChat && (
          <div className="fixed bottom-24 right-8 w-80 md:w-96 max-h-[60vh] z-50 flex flex-col">
              <Card className="bg-card border-border shadow-card flex flex-col flex-grow overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between p-3 border-b border-border">
                  <CardTitle className="text-lg font-semibold text-foreground">Collaboration Chat</CardTitle>
                   <Button variant="ghost" size="icon" onClick={() => setShowChat(false)} className="h-7 w-7 text-muted hover:text-foreground">
                        <X size={18} />
                        <span className="sr-only">Close chat</span>
                    </Button>
                </CardHeader>
                <ScrollArea className="flex-grow p-3 space-y-3">
                  {isLoading && messages.length === 0 ? (
                     <p className="text-center text-muted text-sm py-4">Loading messages...</p>
                  ) : messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.user_id === currentUserId ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[80%] rounded-lg px-3 py-2 ${
                          msg.user_id === currentUserId
                            ? 'bg-primary/90 text-primary-foreground'
                            : 'bg-surface text-foreground'
                        }`}
                      >
                         {/* Display sender email (optional) */}
                         {msg.user_id !== currentUserId && msg.sender_email && (
                             <p className="text-xs font-medium mb-1 opacity-70">{msg.sender_email}</p>
                         )}
                         {/* Display Image or Text */}
                         {msg.is_image ? (
                             <img
                                src={msg.content}
                                alt="Chat image"
                                className="max-w-full h-auto rounded-md my-1"
                                // Add error handling if needed
                             />
                         ) : (
                             <p className="text-sm break-words">{msg.content}</p>
                         )}
                      </div>
                       {/* Timestamp (optional) */}
                       <p className="text-xs text-muted mt-1 px-1">
                           {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </p>
                    </div>
                  ))}
                   <div ref={messagesEndRef} /> {/* Element to scroll to */}
                </ScrollArea>
                <CardFooter className="p-3 border-t border-border flex items-center gap-2">
                  <Input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-grow bg-surface border-border h-9"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isLoading || !currentUserId}
                  />
                   {/* Hidden file input */}
                   <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                        disabled={isLoading || !currentUserId}
                    />
                   {/* Image Upload Button */}
                   <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-muted hover:text-primary"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isLoading || !currentUserId}
                        aria-label="Attach image"
                    >
                        <Paperclip size={18} />
                    </Button>
                  <Button
                    size="icon"
                    className="h-9 w-9 bg-gradient-primary hover:opacity-90 flex-shrink-0"
                    onClick={handleSendMessage}
                    disabled={isLoading || !currentUserId || !newMessage.trim()}
                    aria-label="Send message"
                  >
                    <Send size={18} />
                  </Button>
                </CardFooter>
              </Card>
           </div>
        )}

         {/* Floating Chat Toggle Button - Fixed position */}
        <button
          onClick={() => setShowChat(!showChat)}
          // Tailwind classes for fixed positioning, bottom-right corner, z-index, styling
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-primary text-background shadow-lg shadow-primary/40 flex items-center justify-center hover:scale-105 hover:shadow-xl transition-all duration-200 ease-in-out z-40 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
           aria-label={showChat ? "Hide chat" : "Show chat"}
        >
          {showChat ? <X size={24} /> : <MessageSquare size={24} />}
        </button>

      </div>
    </div>
  );
};

export default Write;
