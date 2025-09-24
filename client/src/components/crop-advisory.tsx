import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useI18n } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sun, Droplets, Bug, TrendingUp, TrendingDown, MapPin, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  condition: string;
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
    rainfall: number;
  }>;
}

interface MarketData {
  prices: Array<{
    crop: string;
    price: number;
    change: number;
    unit: string;
  }>;
  lastUpdated: string;
}

interface CropInfo {
  id: string;
  cropType: string;
  fieldName: string;
  currentStage: string;
  area: number;
  recommendations: string[];
  actions: string[];
  warnings: string[];
}

export function CropAdvisory() {
  const { t, currentLanguage } = useI18n();

  // Mock crop data - in production, this would come from user's profile
  const userCrops: CropInfo[] = [
    {
      id: "1",
      cropType: "Tomato",
      fieldName: "Field A",
      currentStage: "Flowering stage (Week 8)",
      area: 2.5,
      recommendations: [
        "Apply phosphorus-rich fertilizer",
        "Deep watering every 2 days",
        "Monitor for fruit fly activity"
      ],
      actions: ["Apply fertilizer today", "Check irrigation system"],
      warnings: ["Fruit fly peak season approaching"]
    },
    {
      id: "2", 
      cropType: "Rice",
      fieldName: "Field B",
      currentStage: "Tillering stage (Week 4)",
      area: 5.0,
      recommendations: [
        "Maintain 2-3cm water level",
        "Apply urea fertilizer next week",
        "Manual weeding recommended"
      ],
      actions: ["Check water levels", "Plan weeding schedule"],
      warnings: ["Watch for brown plant hopper"]
    }
  ];

  const { data: weatherData } = useQuery<WeatherData>({
    queryKey: ["/api/weather"],
    queryFn: async () => {
      const response = await fetch(`/api/weather?language=${currentLanguage}`);
      return response.json();
    }
  });

  const { data: marketData } = useQuery<MarketData>({
    queryKey: ["/api/market/prices"],
    queryFn: async () => {
      const response = await fetch(`/api/market/prices?language=${currentLanguage}`);
      return response.json();
    }
  });

  const getChangeIcon = (change: number) => {
    return change > 0 ? (
      <TrendingUp className="w-4 h-4 text-green-600" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-600" />
    );
  };

  const getChangeColor = (change: number) => {
    return change > 0 ? "text-green-600" : "text-red-600";
  };

  const getConditionIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'rainy': return <Droplets className="w-5 h-5 text-blue-500" />;
      default: return <Sun className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="mt-4 space-y-6">
      {/* Current Weather & Conditions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🌤️</span>
            <span>{t("todays_agricultural_conditions")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {weatherData ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  {getConditionIcon(weatherData.condition)}
                </div>
                <h4 className="font-semibold">{t("weather")}</h4>
                <p className="text-sm text-muted-foreground capitalize">
                  {weatherData.condition}, {weatherData.temperature}°C
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("perfect_for_irrigation")}
                </p>
              </div>
              
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="font-semibold">{t("soil_moisture")}</h4>
                <p className="text-sm text-muted-foreground">
                  {weatherData.humidity}% - {t("good")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("next_watering_tomorrow")}
                </p>
              </div>
              
              <div className="bg-primary/10 rounded-lg p-4 text-center">
                <Bug className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <h4 className="font-semibold">{t("pest_alert")}</h4>
                <p className="text-sm text-muted-foreground">
                  {t("low_risk")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("monitor_regularly")}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-muted-foreground">{t("loading_weather_data")}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Crop Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🌱</span>
            <span>{t("your_crop_recommendations")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {userCrops.map((crop) => (
            <div key={crop.id} className="border border-border rounded-lg p-4 bg-primary/5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-primary mb-1">
                    {crop.cropType} - {crop.fieldName}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {crop.currentStage}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {crop.area} acres
                  </Badge>
                </div>
                <div className="text-right">
                  <span className="text-2xl">🌾</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h5 className="font-medium text-sm mb-2 flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{t("todays_actions")}</span>
                  </h5>
                  <ul className="text-sm space-y-1">
                    {crop.actions.map((action, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-green-600">✓</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-medium text-sm mb-2">{t("recommendations")}</h5>
                  <ul className="text-sm space-y-1">
                    {crop.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-blue-600">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {crop.warnings.length > 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                    <h5 className="font-medium text-sm mb-2 text-yellow-800 flex items-center space-x-1">
                      <Bug className="w-4 h-4" />
                      <span>{t("warnings")}</span>
                    </h5>
                    <ul className="text-sm space-y-1">
                      {crop.warnings.map((warning, index) => (
                        <li key={index} className="flex items-start space-x-2 text-yellow-700">
                          <span>⚠️</span>
                          <span>{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Market Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>📊</span>
            <span>{t("market_intelligence")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {marketData ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold">{t("todays_prices")} (₹/Quintal)</h4>
                <div className="space-y-3">
                  {marketData.prices.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                      <span className="font-medium">{item.crop}</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold">₹{item.price.toLocaleString()}</span>
                        <div className={cn("flex items-center space-x-1", getChangeColor(item.change))}>
                          {getChangeIcon(item.change)}
                          <span className="text-sm">{Math.abs(item.change)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("last_updated")}: {new Date(marketData.lastUpdated).toLocaleString()}
                </p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">{t("best_selling_markets")}</h4>
                <div className="space-y-3">
                  <div className="bg-muted/30 rounded p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>Kochi Market</span>
                        </p>
                        <p className="text-sm text-muted-foreground">Tomato: ₹3,200/quintal</p>
                        <p className="text-xs text-muted-foreground">Distance: 45km</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted/30 rounded p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>Thrissur Mandi</span>
                        </p>
                        <p className="text-sm text-muted-foreground">Rice: ₹2,300/quintal</p>
                        <p className="text-xs text-muted-foreground">Distance: 28km</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-muted-foreground">{t("loading_market_data")}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
