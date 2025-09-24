import { useState } from "react";
import { ChatInterface } from "@/components/chat-interface";
import { DiseaseDetection } from "@/components/disease-detection";
import { CropAdvisory } from "@/components/crop-advisory";
import { FinancialGuidance } from "@/components/financial-guidance";
import { LanguageSelector } from "@/components/language-selector";
import { VoiceAssistant } from "@/components/voice-assistant";
import { useI18n } from "@/lib/i18n";
import { Mic, MessageCircle, Leaf, TrendingUp, DollarSign } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat");
  const { t } = useI18n();

  const tabs = [
    { id: "chat", label: "Chat Assistant", icon: MessageCircle },
    { id: "disease", label: "Disease Detection", icon: Leaf },
    { id: "advisory", label: "Crop Advisory", icon: TrendingUp },
    { id: "finance", label: "Finance Guide", icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                🌱
              </div>
              <div>
                <h1 className="text-xl font-bold">Digital Krishi Officer</h1>
                <p className="text-xs opacity-90">AI Agricultural Guidance</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <LanguageSelector />
              
              <button 
                className="p-2 rounded-full hover:bg-primary-foreground/20 transition-colors"
                data-testid="button-user-profile"
              >
                <div className="w-6 h-6 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  👤
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-card border-b border-border sticky top-16 z-30">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`flex-shrink-0 px-4 py-3 font-medium text-sm border-b-2 flex items-center space-x-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                  data-testid={`tab-${tab.id}`}
                >
                  <Icon size={16} />
                  <span>{t(tab.label.toLowerCase().replace(" ", "_"))}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 pb-20">
        {activeTab === "chat" && <ChatInterface />}
        {activeTab === "disease" && <DiseaseDetection />}
        {activeTab === "advisory" && <CropAdvisory />}
        {activeTab === "finance" && <FinancialGuidance />}
      </div>

      {/* Floating Voice Assistant */}
      <VoiceAssistant />
    </div>
  );
}
