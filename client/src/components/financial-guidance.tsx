import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useI18n } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  IndianRupee, 
  PieChart, 
  Percent, 
  CreditCard, 
  Shield, 
  TrendingUp,
  Lightbulb,
  PiggyBank,
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FinancialData {
  expectedIncome: number;
  totalInvestment: number;
  profitMargin: number;
  expenses: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
}

interface LoanOption {
  name: string;
  interestRate: number;
  maxAmount: number;
  tenure: string;
  processingFee: string;
  collateral: string;
  purpose: string;
  recommended?: boolean;
}

interface InsuranceOption {
  name: string;
  premium: string;
  coverage: string;
  sumInsured: number;
  claimSettlement: string;
  features: string[];
}

export function FinancialGuidance() {
  const { t, currentLanguage } = useI18n();

  // Mock financial data - in production, this would come from user's financial records
  const financialData: FinancialData = {
    expectedIncome: 245000,
    totalInvestment: 85000,
    profitMargin: 65,
    expenses: [
      { category: "Seeds & Planting", amount: 25000, percentage: 29 },
      { category: "Fertilizers", amount: 20000, percentage: 24 },
      { category: "Labor", amount: 18000, percentage: 21 },
      { category: "Irrigation", amount: 12000, percentage: 14 },
      { category: "Equipment", amount: 10000, percentage: 12 }
    ]
  };

  const loanOptions: LoanOption[] = [
    {
      name: "Kisan Credit Card (KCC)",
      interestRate: 7,
      maxAmount: 300000,
      tenure: "5 years",
      processingFee: "Nil",
      collateral: "Not required",
      purpose: "All farming needs",
      recommended: true
    },
    {
      name: "Crop Loan",
      interestRate: 9,
      maxAmount: 100000,
      tenure: "1 year",
      processingFee: "1%",
      collateral: "Crop hypothecation",
      purpose: "Seeds, fertilizers, etc."
    },
    {
      name: "Equipment Loan",
      interestRate: 11,
      maxAmount: 500000,
      tenure: "7 years",
      processingFee: "2%",
      collateral: "Equipment mortgage",
      purpose: "Machinery purchase"
    }
  ];

  const insuranceOptions: InsuranceOption[] = [
    {
      name: "Pradhan Mantri Fasal Bima Yojana",
      premium: "2% of sum insured (Kharif crops)",
      coverage: "Natural disasters, pests, diseases",
      sumInsured: 200000,
      claimSettlement: "Within 2 months",
      features: [
        "Government subsidized",
        "Comprehensive coverage",
        "Technology-enabled claims",
        "No upper limit on coverage"
      ]
    },
    {
      name: "Weather-based Insurance",
      premium: "3-5% of sum insured",
      coverage: "Rainfall, temperature variations",
      sumInsured: 150000,
      claimSettlement: "Automatic, weather-triggered",
      features: [
        "Quick settlement",
        "No loss assessment",
        "Weather station data",
        "Parametric coverage"
      ]
    }
  ];

  const financialTips = [
    {
      icon: <TrendingUp className="w-5 h-5 text-primary" />,
      title: "Diversify Your Crops",
      description: "Plant different crops to reduce risk and ensure steady income throughout the year.",
      color: "bg-primary/5"
    },
    {
      icon: <PiggyBank className="w-5 h-5 text-secondary" />,
      title: "Maintain Emergency Fund",
      description: "Keep aside 20% of your income for unexpected expenses or crop failures.",
      color: "bg-secondary/5"
    },
    {
      icon: <Target className="w-5 h-5 text-accent" />,
      title: "Track Your Expenses",
      description: "Record all farming expenses to better understand your profit margins and plan future investments.",
      color: "bg-accent/5"
    }
  ];

  return (
    <div className="mt-4 space-y-6">
      {/* Financial Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>💰</span>
            <span>{t("financial_dashboard")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-primary/10 rounded-lg p-4">
              <IndianRupee className="w-6 h-6 text-primary mb-2" />
              <h4 className="font-semibold">{t("expected_income")}</h4>
              <p className="text-2xl font-bold text-primary">
                ₹{financialData.expectedIncome.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">{t("this_season_estimate")}</p>
            </div>
            
            <div className="bg-secondary/10 rounded-lg p-4">
              <PieChart className="w-6 h-6 text-secondary mb-2" />
              <h4 className="font-semibold">{t("investment")}</h4>
              <p className="text-2xl font-bold text-secondary">
                ₹{financialData.totalInvestment.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">{t("total_costs_so_far")}</p>
            </div>
            
            <div className="bg-accent/10 rounded-lg p-4">
              <Percent className="w-6 h-6 text-accent mb-2" />
              <h4 className="font-semibold">{t("profit_margin")}</h4>
              <p className="text-2xl font-bold text-accent">{financialData.profitMargin}%</p>
              <p className="text-sm text-muted-foreground">{t("projected_roi")}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expense Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>📊</span>
            <span>{t("expense_breakdown")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {financialData.expenses.map((expense, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: `hsl(${index * 60}, 60%, 50%)` }}
                  />
                  <span className="font-medium">{expense.category}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-muted-foreground">{expense.percentage}%</span>
                  <span className="font-semibold">₹{expense.amount.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Loans and Insurance */}
      <Tabs defaultValue="loans" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="loans" className="flex items-center space-x-2">
            <CreditCard className="w-4 h-4" />
            <span>{t("loans_credit")}</span>
          </TabsTrigger>
          <TabsTrigger value="insurance" className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>{t("insurance")}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="loans" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>{t("credit_loan_options")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loanOptions.map((loan, index) => (
                <div key={index} className={cn(
                  "border border-border rounded-lg p-4",
                  loan.recommended && "bg-primary/5 border-primary/20"
                )}>
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-primary">{loan.name}</h4>
                    {loan.recommended && (
                      <Badge variant="default" className="bg-primary text-primary-foreground">
                        {t("recommended")}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                    <div className="space-y-2">
                      <p><strong>{t("interest_rate")}:</strong> {loan.interestRate}% per annum</p>
                      <p><strong>{t("loan_limit")}:</strong> Up to ₹{loan.maxAmount.toLocaleString()}</p>
                      <p><strong>{t("tenure")}:</strong> {loan.tenure}</p>
                    </div>
                    <div className="space-y-2">
                      <p><strong>{t("processing_fee")}:</strong> {loan.processingFee}</p>
                      <p><strong>{t("collateral")}:</strong> {loan.collateral}</p>
                      <p><strong>{t("purpose")}:</strong> {loan.purpose}</p>
                    </div>
                  </div>
                  
                  <Button 
                    className={cn(
                      "w-full sm:w-auto",
                      loan.recommended ? "bg-primary" : "bg-secondary"
                    )}
                    data-testid={`button-apply-loan-${index}`}
                  >
                    {loan.recommended ? t("apply_now") : t("learn_more")}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insurance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>{t("crop_insurance")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insuranceOptions.map((insurance, index) => (
                  <div key={index} className="border border-border rounded-lg p-4">
                    <h4 className="font-semibold text-primary mb-3 flex items-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span>{insurance.name}</span>
                    </h4>
                    
                    <div className="space-y-2 text-sm mb-4">
                      <p><strong>{t("premium")}:</strong> {insurance.premium}</p>
                      <p><strong>{t("coverage")}:</strong> {insurance.coverage}</p>
                      <p><strong>{t("sum_insured")}:</strong> Up to ₹{insurance.sumInsured.toLocaleString()}</p>
                      <p><strong>{t("claim_settlement")}:</strong> {insurance.claimSettlement}</p>
                    </div>
                    
                    <div className="mb-4">
                      <h5 className="font-medium text-sm mb-2">{t("key_features")}:</h5>
                      <ul className="text-xs space-y-1">
                        {insurance.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-2">
                            <span className="text-green-600">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      variant={index === 0 ? "default" : "outline"}
                      data-testid={`button-insurance-${index}`}
                    >
                      {index === 0 ? t("enroll_now") : t("get_quote")}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Financial Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5" />
            <span>{t("financial_tips")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {financialTips.map((tip, index) => (
              <div key={index} className={cn("flex items-start space-x-3 p-3 rounded-lg", tip.color)}>
                {tip.icon}
                <div>
                  <h5 className="font-semibold mb-1">{tip.title}</h5>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
