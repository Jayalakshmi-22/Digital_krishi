import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useI18n } from "@/lib/i18n";
import { useSpeech } from "@/hooks/use-speech";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mic, Send, Bot, User, MicOff, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
  language: string;
}

export function ChatInterface() {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t, currentLanguage } = useI18n();
  const { isListening, startListening, stopListening, transcript, resetTranscript, speakText } = useSpeech();
  const queryClient = useQueryClient();

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        message,
        language: currentLanguage,
        userId: "current-user" // In production, get from auth context
      });
      return response.json();
    },
    onSuccess: (data) => {
      // Add assistant response to messages
      const assistantMessage: Message = {
        id: Date.now().toString() + "-assistant",
        content: data.message,
        role: "assistant",
        timestamp: new Date(),
        language: currentLanguage
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Speak the response if voice is enabled
      if (data.message) {
        speakText(data.message);
      }
    },
    onError: (error) => {
      console.error("Chat error:", error);
    }
  });

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message to state
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      role: "user",
      timestamp: new Date(),
      language: currentLanguage
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    
    // Send to API
    sendMessageMutation.mutate(message);
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // Handle transcript updates
  useEffect(() => {
    if (transcript) {
      setInputMessage(transcript);
    }
  }, [transcript]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Add initial welcome message
  useEffect(() => {
    const welcomeMessage: Message = {
      id: "welcome",
      content: t("welcome_message"),
      role: "assistant",
      timestamp: new Date(),
      language: currentLanguage
    };
    setMessages([welcomeMessage]);
  }, [currentLanguage, t]);

  const quickActions = [
    { icon: "🌤️", label: t("weather_update"), action: () => handleSendMessage("Show me today's weather") },
    { icon: "📊", label: t("market_prices"), action: () => handleSendMessage("What are the current market prices?") },
    { icon: "🏛️", label: "Govt. Schemes", action: () => handleSendMessage("Tell me about government schemes") },
    { icon: "📅", label: "Crop Calendar", action: () => handleSendMessage("Show crop calendar for this month") },
  ];

  return (
    <div className="mt-4 space-y-6">
      {/* Chat Interface */}
      <Card className="h-96 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-primary/5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Bot size={20} className="text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold">{t("krishi_assistant")}</h3>
              <p className="text-sm text-muted-foreground">Online • Ready to help</p>
            </div>
            <div className="ml-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={handleVoiceToggle}
                className={cn(
                  "w-8 h-8 p-0",
                  isListening && "bg-secondary text-secondary-foreground animate-pulse"
                )}
                data-testid="button-voice-toggle"
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start space-x-3",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-primary-foreground" />
                </div>
              )}
              
              <div
                className={cn(
                  "rounded-lg p-3 max-w-xs",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border"
                )}
              >
                <p className="text-sm">{message.content}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs opacity-75">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {message.role === "assistant" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 opacity-50 hover:opacity-100"
                      onClick={() => speakText(message.content)}
                      data-testid={`button-speak-${message.id}`}
                    >
                      <Volume2 size={12} />
                    </Button>
                  )}
                </div>
              </div>

              {message.role === "user" && (
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <User size={16} className="text-accent-foreground" />
                </div>
              )}
            </div>
          ))}
          
          {sendMessageMutation.isPending && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-primary-foreground" />
              </div>
              <div className="bg-card border border-border rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-75" />
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-150" />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleVoiceToggle}
              className={cn(
                "w-10 h-10 p-0",
                isListening && "bg-secondary text-secondary-foreground animate-pulse"
              )}
              data-testid="button-voice-input"
            >
              <Mic size={16} />
            </Button>
            
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t("type_message_placeholder")}
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage(inputMessage);
                }
              }}
              disabled={sendMessageMutation.isPending}
              data-testid="input-message"
            />
            
            <Button
              onClick={() => handleSendMessage(inputMessage)}
              disabled={!inputMessage.trim() || sendMessageMutation.isPending}
              size="sm"
              className="w-10 h-10 p-0"
              data-testid="button-send-message"
            >
              <Send size={16} />
            </Button>
          </div>
          
          {isListening && (
            <p className="text-xs text-muted-foreground mt-2 text-center animate-pulse">
              🎤 Listening... Speak now
            </p>
          )}
        </div>
      </Card>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold mb-4">{t("quick_actions")}</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-accent/10"
              onClick={action.action}
              data-testid={`button-quick-action-${index}`}
            >
              <span className="text-2xl">{action.icon}</span>
              <div className="text-center">
                <p className="font-medium">{action.label}</p>
              </div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
