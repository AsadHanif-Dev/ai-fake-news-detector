'use client';

import { useState } from 'react';
import Link from 'next/link';
import AnalysisForm from '@/components/AnalysisForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import { AnalysisResult } from '@/types';

export default function HomePage() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  return (
    <>
      <nav className="nav">
        <div className="nav-content">
          <h1>News Credibility Analyzer</h1>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/dashboard">Dashboard</Link>
          </div>
        </div>
      </nav>

      <div className="hero">
        <h1>Detecting Misinformation</h1>
        <p>
          Advanced credibility analysis powered by natural language processing.
          Identify misinformation, bias, and manipulative language patterns in news content.
        </p>
        <div className="hero-cta">
          <a href="#analyze" className="btn btn-primary">Analyze Content</a>
        </div>
      </div>

      <div className="container" id="analyze">
        <div className="card">
          <h2 style={{ marginBottom: '0.75rem', fontSize: '1.75rem', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.03em' }}>
            Content Analysis
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2rem', lineHeight: '1.6', fontSize: '1rem' }}>
            Paste any news article to analyze for potential misinformation, bias, and logical fallacies.
          </p>
          
          <AnalysisForm onAnalysisComplete={setAnalysisResult} />
        </div>

        {analysisResult && <ResultsDisplay result={analysisResult} />}

        <div className="card" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <h3 style={{ marginBottom: '1rem', color: '#ffffff', fontWeight: '600', fontSize: '1.125rem', letterSpacing: '-0.02em' }}>How It Works</h3>
          <ul style={{ lineHeight: '1.8', color: 'rgba(255, 255, 255, 0.7)', paddingLeft: '1.5rem', fontSize: '1rem' }}>
            <li>Enter article content (minimum 50 characters, maximum 10,000)</li>
            <li>Natural language processing analyzes content structure, patterns, and context</li>
            <li>Receive comprehensive results with classification, probability scores, and analysis</li>
            <li>Review detected manipulative language, logical fallacies, and bias patterns</li>
          </ul>
        </div>
      </div>
    </>
  );
}
