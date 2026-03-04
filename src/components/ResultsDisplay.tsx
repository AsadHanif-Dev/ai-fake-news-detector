'use client';

import { AnalysisResult } from '@/types';

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const getVerdictClass = (classification: string) => {
    switch (classification) {
      case 'Reliable':
        return 'verdict-reliable';
      case 'Misleading':
        return 'verdict-misleading';
      case 'Fake':
        return 'verdict-fake';
      default:
        return '';
    }
  };

  const getProbabilityColor = (probability: number) => {
    if (probability < 33) return '#10b981'; // Green
    if (probability < 66) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  return (
    <div className="card">
      <div className="result-header">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.03em' }}>Analysis Results</h2>
        <span className={`verdict-badge ${getVerdictClass(result.classification)}`}>
          {result.classification}
        </span>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: '1.0625rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.7' }}>
          {result.ui_verdict}
        </p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div className="metric">
          <span className="metric-label">Misinformation Probability</span>
          <span 
            className="metric-value" 
            style={{ color: getProbabilityColor(result.misinformation_probability) }}
          >
            {result.misinformation_probability}%
          </span>
        </div>
        
        <div className="metric">
          <span className="metric-label">Confidence Score</span>
          <span className="metric-value">{result.confidence}%</span>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#ffffff', fontSize: '1.125rem', fontWeight: '600', letterSpacing: '-0.02em' }}>Summary</h3>
        <p style={{ lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.8)', fontSize: '1rem' }}>{result.summary}</p>
      </div>

      {result.key_claims && result.key_claims.length > 0 && (
        <div className="list-section">
          <h3>Key Claims</h3>
          <ul>
            {result.key_claims.map((claim, index) => (
              <li key={index}>{claim}</li>
            ))}
          </ul>
        </div>
      )}

      {result.manipulative_language_detected && result.manipulative_language_detected.length > 0 && (
        <div className="list-section">
          <h3>Manipulative Language Detected</h3>
          <ul>
            {result.manipulative_language_detected.map((item, index) => (
              <li key={index} style={{ borderLeftColor: '#fbbf24' }}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {result.logical_fallacies && result.logical_fallacies.length > 0 && (
        <div className="list-section">
          <h3>Logical Fallacies</h3>
          <ul>
            {result.logical_fallacies.map((fallacy, index) => (
              <li key={index} style={{ borderLeftColor: '#f87171' }}>{fallacy}</li>
            ))}
          </ul>
        </div>
      )}

      {result.bias_analysis && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#ffffff', fontSize: '1.125rem', fontWeight: '600', letterSpacing: '-0.02em' }}>Bias Analysis</h3>
          <p style={{ 
            lineHeight: '1.7', 
            color: 'rgba(255, 255, 255, 0.8)', 
            background: 'rgba(255, 255, 255, 0.03)', 
            padding: '1.25rem', 
            borderRadius: '8px',
            fontSize: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            {result.bias_analysis}
          </p>
        </div>
      )}

      <div>
        <h3 style={{ marginBottom: '1rem', color: '#ffffff', fontSize: '1.125rem', fontWeight: '600', letterSpacing: '-0.02em' }}>Detailed Explanation</h3>
        <p style={{ lineHeight: '1.7', color: 'rgba(255, 255, 255, 0.8)', fontSize: '1rem' }}>{result.explanation}</p>
      </div>
    </div>
  );
}
