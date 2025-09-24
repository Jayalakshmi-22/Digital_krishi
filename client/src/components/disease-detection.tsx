import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Camera, Upload, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface DetectionResult {
  disease: string;
  confidence: number;
  description: string;
  treatments: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
}

export function DiseaseDetection() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const { t, currentLanguage } = useI18n();

  const detectDiseaseMutation = useMutation({
    mutationFn: async (imageFile: File) => {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("language", currentLanguage);
      formData.append("userId", "current-user");

      const response = await fetch("/api/disease/detect", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Disease detection failed");
      }

      return response.json();
    },
    onSuccess: (data: DetectionResult) => {
      setDetectionResult(data);
    },
    onError: (error) => {
      console.error("Detection error:", error);
    }
  });

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setDetectionResult(null);
      
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleCameraCapture = () => {
    // In a real implementation, this would open the camera
    // For now, we'll trigger the file input
    document.getElementById("camera-input")?.click();
  };

  const handleUpload = () => {
    document.getElementById("file-input")?.click();
  };

  const handleDetection = () => {
    if (selectedImage) {
      detectDiseaseMutation.mutate(selectedImage);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return <CheckCircle className="w-4 h-4" />;
      case 'medium': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <XCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="mt-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🔬</span>
            <span>{t("plant_disease_detection")}</span>
          </CardTitle>
          <p className="text-muted-foreground">
            {t("upload_plant_photo_description")}
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Image Upload Area */}
          {!previewUrl ? (
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <div className="space-y-4">
                <Camera size={48} className="mx-auto text-muted-foreground" />
                <h3 className="text-lg font-semibold">{t("take_or_upload_photo")}</h3>
                <p className="text-muted-foreground">{t("supported_formats")}</p>
                
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={handleCameraCapture}
                    className="flex items-center space-x-2"
                    data-testid="button-camera-capture"
                  >
                    <Camera size={16} />
                    <span>{t("take_photo")}</span>
                  </Button>
                  
                  <Button
                    variant="secondary"
                    onClick={handleUpload}
                    className="flex items-center space-x-2"
                    data-testid="button-upload-image"
                  >
                    <Upload size={16} />
                    <span>{t("upload_from_gallery")}</span>
                  </Button>
                </div>
              </div>
              
              <input
                id="camera-input"
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleImageSelect}
                className="hidden"
                data-testid="input-camera"
              />
              
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
                data-testid="input-file"
              />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Preview */}
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="Plant preview"
                  className="w-full max-w-md mx-auto rounded-lg border border-border"
                  data-testid="img-preview"
                />
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedImage(null);
                    setPreviewUrl(null);
                    setDetectionResult(null);
                  }}
                  className="absolute top-2 right-2"
                  data-testid="button-remove-image"
                >
                  ✕
                </Button>
              </div>
              
              {/* Analysis Button */}
              <div className="text-center">
                <Button
                  onClick={handleDetection}
                  disabled={detectDiseaseMutation.isPending}
                  className="px-8"
                  data-testid="button-analyze-image"
                >
                  {detectDiseaseMutation.isPending ? (
                    <span className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      <span>{t("analyzing")}</span>
                    </span>
                  ) : (
                    t("analyze_plant")
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Detection Results */}
          {detectionResult && (
            <div className="space-y-4">
              <Alert className={cn(
                "border",
                detectionResult.disease === "healthy" 
                  ? "border-green-200 bg-green-50" 
                  : "border-red-200 bg-red-50"
              )}>
                <div className="flex items-center space-x-2">
                  {getSeverityIcon(detectionResult.severity)}
                  <AlertDescription className="flex-1">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-lg">
                          {detectionResult.disease === "healthy" 
                            ? t("plant_healthy") 
                            : `${t("disease_detected")}: ${detectionResult.disease}`
                          }
                        </h4>
                        <span className={cn("text-sm font-medium", getSeverityColor(detectionResult.severity))}>
                          {Math.round(detectionResult.confidence * 100)}% {t("confidence")}
                        </span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        {detectionResult.description}
                      </p>
                    </div>
                  </AlertDescription>
                </div>
              </Alert>

              {detectionResult.disease !== "healthy" && (
                <div className="grid gap-4 md:grid-cols-2">
                  {/* Treatment */}
                  {detectionResult.treatments.length > 0 && (
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center space-x-2">
                          <span>💊</span>
                          <span>{t("treatment")}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-sm space-y-1">
                          {detectionResult.treatments.map((treatment, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <span className="text-muted-foreground">•</span>
                              <span>{treatment}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  {/* Prevention */}
                  {detectionResult.prevention.length > 0 && (
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center space-x-2">
                          <span>🛡️</span>
                          <span>{t("prevention")}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-sm space-y-1">
                          {detectionResult.prevention.map((prevention, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <span className="text-muted-foreground">•</span>
                              <span>{prevention}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {detectionResult.severity === "high" && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="font-medium text-red-800">⚠️ {t("safety_note")}</p>
                    <p className="text-xs text-red-700 mt-1">
                      {t("safety_warning")}
                    </p>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
