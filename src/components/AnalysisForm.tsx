'use client';

import { useState } from 'react';
import { AnalysisResult } from '@/types';

interface AnalysisFormProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

export default function AnalysisForm({ onAnalysisComplete }: AnalysisFormProps) {
  const [articleText, setArticleText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ articleText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze article');
      }

      if (data.success && data.data) {
        onAnalysisComplete(data.data);
        setArticleText(''); // Clear the form
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while analyzing the article');
    } finally {
      setLoading(false);
    }
  };

  const charCount = articleText.length;
  const maxChars = 10000;

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="articleText">
          Article Content
          <span style={{ float: 'right', fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.5)', fontWeight: '400' }}>
            {charCount} / {maxChars}
          </span>
        </label>
        <textarea
          id="articleText"
          value={articleText}
          onChange={(e) => setArticleText(e.target.value)}
          placeholder="Paste the news article you want to analyze..."
          rows={12}
          maxLength={maxChars}
          required
          disabled={loading}
        />
      </div>

      {error && (
        <div className="error">
          <strong>Error:</strong> {error}
        </div>
      )}

      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={loading || charCount < 50}
      >
        {loading ? 'Analyzing...' : 'Analyze Article'}
      </button>

      {charCount < 50 && charCount > 0 && (
        <p style={{ marginTop: '0.75rem', color: '#fbbf24', fontSize: '0.9375rem' }}>
          Minimum 50 characters required
        </p>
      )}
    </form>
  );
}
