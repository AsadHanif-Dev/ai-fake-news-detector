// TypeScript types and interfaces for the application

export interface AnalysisResult {
  classification: 'Reliable' | 'Misleading' | 'Fake';
  misinformation_probability: number;
  confidence: number;
  summary: string;
  key_claims: string[];
  manipulative_language_detected: string[];
  logical_fallacies: string[];
  bias_analysis: string;
  explanation: string;
  ui_verdict: string;
}

export interface AnalysisDocument extends AnalysisResult {
  _id?: string;
  articleText: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalAnalyses: number;
  reliableCount: number;
  misleadingCount: number;
  fakeCount: number;
  averageProbability: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  confusionMatrix: {
    truePositive: number;
    falsePositive: number;
    trueNegative: number;
    falseNegative: number;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
