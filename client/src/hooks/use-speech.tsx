import { useState, useEffect, useCallback, useRef } from "react";
import { useI18n } from "@/lib/i18n";

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  error?: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  addEventListener(type: 'result', listener: (event: SpeechRecognitionEvent) => void): void;
  addEventListener(type: 'error', listener: (event: SpeechRecognitionEvent) => void): void;
  addEventListener(type: 'end', listener: () => void): void;
  addEventListener(type: string, listener: EventListener): void;
  removeEventListener(type: string, listener: EventListener): void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

export function useSpeech() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { currentLanguage } = useI18n();

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        setIsSupported(true);
        const recognition = new SpeechRecognition();
        
        recognition.continuous = true;
        recognition.interimResults = true;
        
        // Map language codes to speech recognition languages
        const langMap: Record<string, string> = {
          en: "en-US",
          te: "te-IN",
          kn: "kn-IN", 
          hi: "hi-IN",
          ml: "ml-IN"
        };
        
        recognition.lang = langMap[currentLanguage] || "en-US";

        recognition.addEventListener('result', (event: SpeechRecognitionEvent) => {
          let finalTranscript = "";
          let interimTranscript = "";

          for (let i = event.results.length - 1; i >= 0; i--) {
            const result = event.results[i];
            const transcriptText = result[0].transcript;
            
            if (result.isFinal) {
              finalTranscript = transcriptText;
            } else {
              interimTranscript = transcriptText;
            }
          }

          setTranscript(finalTranscript || interimTranscript);
        });

        recognition.addEventListener('error', (event: SpeechRecognitionEvent) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        });

        recognition.addEventListener('end', () => {
          setIsListening(false);
        });

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [currentLanguage]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && isSupported) {
      try {
        setTranscript("");
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    } else {
      console.warn('Speech recognition not supported');
    }
  }, [isSupported]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
  }, []);

  // Text-to-speech functionality
  const speakText = useCallback(async (text: string) => {
    if (!text) return;

    try {
      // Try using the API first for better quality
      const response = await fetch("/api/voice/synthesize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          language: currentLanguage
        }),
      });

      if (response.ok) {
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        await audio.play();
        return;
      }
    } catch (error) {
      console.warn('API TTS failed, falling back to browser TTS:', error);
    }

    // Fallback to browser's speech synthesis
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Map language codes for speech synthesis
      const langMap: Record<string, string> = {
        en: "en-US",
        te: "te-IN",
        kn: "kn-IN",
        hi: "hi-IN", 
        ml: "ml-IN"
      };
      
      utterance.lang = langMap[currentLanguage] || "en-US";
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      speechSynthesis.speak(utterance);
    }
  }, [currentLanguage]);

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
    speakText
  };
}
