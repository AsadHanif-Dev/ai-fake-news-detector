import mongoose, { Schema, Model } from 'mongoose';

export interface IAnalysis {
  articleText: string;
  classification: 'Reliable' | 'Misleading' | 'Fake';
  misinformationProbability: number;
  confidence: number;
  summary: string;
  keyClaims: string[];
  manipulativeLanguage: string[];
  logicalFallacies: string[];
  biasAnalysis: string;
  explanation: string;
  createdAt: Date;
}

const AnalysisSchema = new Schema<IAnalysis>({
  articleText: {
    type: String,
    required: true,
    maxlength: 10000,
  },
  classification: {
    type: String,
    required: true,
    enum: ['Reliable', 'Misleading', 'Fake'],
  },
  misinformationProbability: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  confidence: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  summary: {
    type: String,
    required: true,
  },
  keyClaims: {
    type: [String],
    default: [],
  },
  manipulativeLanguage: {
    type: [String],
    default: [],
  },
  logicalFallacies: {
    type: [String],
    default: [],
  },
  biasAnalysis: {
    type: String,
    required: true,
  },
  explanation: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create indexes for better query performance
AnalysisSchema.index({ createdAt: -1 });
AnalysisSchema.index({ classification: 1 });

const Analysis: Model<IAnalysis> =
  mongoose.models.Analysis || mongoose.model<IAnalysis>('Analysis', AnalysisSchema);

export default Analysis;
