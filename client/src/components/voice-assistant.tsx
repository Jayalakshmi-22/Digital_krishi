import { useState, useEffect } from "react";
import { useSpeech } from "@/hooks/use-speech";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export function VoiceAssistant() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSpeakingEnabled, setIsSpeakingEnabled] = useState(true);
  const { isListening, startListening, stopListening, transcript, resetTranscript } = useSpeech();
  const { t, currentLanguage } = useI18n();

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      setIsExpanded(false);
    } else {
      startListening();
      setIsExpanded(true);
    }
  };

  const handleSpeakToggle = () => {
    setIsSpeakingEnabled(!isSpeakingEnabled);
  };

  // Auto-collapse when listening stops
  useEffect(() => {
    if (!isListening && isExpanded) {
      const timer = setTimeout(() => {
        setIsExpanded(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isListening, isExpanded]);

  return (
    <>
      {/* Expanded Voice Interface */}
      {isExpanded && (
        <div className="fixed bottom-24 right-4 z-50">
          <Card className="w-80 shadow-lg border-primary/20">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm">{t("voice_assistant")}</h3>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSpeakToggle}
                      className="h-8 w-8 p-0"
                      data-testid="button-toggle-speaking"
                    >
                      {isSpeakingEnabled ? (
                        <Volume2 size={14} className="text-primary" />
                      ) : (
                        <VolumeX size={14} className="text-muted-foreground" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsExpanded(false)}
                      className="h-8 w-8 p-0"
                      data-testid="button-close-voice-panel"
                    >
                      ✕
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className={cn(
                    "p-3 rounded-lg border-2 border-dashed transition-colors",
                    isListening 
                      ? "border-primary bg-primary/5" 
                      : "border-border bg-muted/30"
                  )}>
                    {isListening ? (
                      <div className="text-center">
                        <div className="w-6 h-6 bg-primary rounded-full mx-auto mb-2 animate-pulse" />
                        <p className="text-sm font-medium text-primary">
                          {t("listening_speak_now")}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {t("language")}: {currentLanguage.toUpperCase()}
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Mic className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          {t("tap_to_speak")}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {transcript && (
                    <div className="p-3 bg-card border border-border rounded-lg">
                      <p className="text-sm font-medium mb-1">{t("you_said")}:</p>
                      <p className="text-sm text-muted-foreground">{transcript}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetTranscript}
                        className="mt-2 h-6 text-xs"
                        data-testid="button-clear-transcript"
                      >
                        {t("clear")}
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-center">
                  <Button
                    onClick={handleVoiceToggle}
                    variant={isListening ? "destructive" : "default"}
                    size="sm"
                    className="w-full"
                    data-testid="button-voice-assistant-toggle"
                  >
                    {isListening ? (
                      <>
                        <MicOff size={14} className="mr-2" />
                        {t("stop_listening")}
                      </>
                    ) : (
                      <>
                        <Mic size={14} className="mr-2" />
                        {t("start_listening")}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Floating Voice Button */}
      <Button
        onClick={handleVoiceToggle}
        className={cn(
          "fixed bottom-4 right-4 z-40 w-16 h-16 rounded-full shadow-lg",
          "bg-secondary text-secondary-foreground hover:bg-secondary/90",
          isListening && "animate-pulse bg-destructive hover:bg-destructive/90"
        )}
        data-testid="button-floating-voice-assistant"
      >
        {isListening ? <MicOff size={24} /> : <Mic size={24} />}
      </Button>
    </>
  );
}
