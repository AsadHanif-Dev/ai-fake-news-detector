'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardCharts from '@/components/DashboardCharts';
import { DashboardStats } from '@/types';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/analyze');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch statistics');
      }

      if (data.success && data.data) {
        setStats(data.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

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

      <div className="container" style={{ paddingTop: '3rem' }}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h2 className="section-title">
            Analytics Dashboard
          </h2>
          <p className="section-subtitle">
            Comprehensive overview of analyzed content and model performance metrics
          </p>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading dashboard data...</p>
          </div>
        )}

        {error && (
          <div className="card">
            <div className="error">{error}</div>
          </div>
        )}

        {stats && !loading && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Analyses</h3>
                <div className="value">{stats.totalAnalyses}</div>
              </div>

              <div className="stat-card">
                <h3>Reliable Articles</h3>
                <div className="value" style={{ color: '#10b981' }}>
                  {stats.reliableCount}
                </div>
              </div>

              <div className="stat-card">
                <h3>Misleading Articles</h3>
                <div className="value" style={{ color: '#f59e0b' }}>
                  {stats.misleadingCount}
                </div>
              </div>

              <div className="stat-card">
                <h3>Fake Articles</h3>
                <div className="value" style={{ color: '#ef4444' }}>
                  {stats.fakeCount}
                </div>
              </div>

              <div className="stat-card">
                <h3>Avg. Misinformation %</h3>
                <div className="value">{stats.averageProbability.toFixed(1)}%</div>
              </div>

              <div className="stat-card">
                <h3>Model Accuracy</h3>
                <div className="value">{stats.accuracy.toFixed(1)}%</div>
              </div>

              <div className="stat-card">
                <h3>Precision</h3>
                <div className="value">{stats.precision.toFixed(1)}%</div>
              </div>

              <div className="stat-card">
                <h3>Recall</h3>
                <div className="value">{stats.recall.toFixed(1)}%</div>
              </div>

              <div className="stat-card">
                <h3>F1 Score</h3>
                <div className="value">{stats.f1Score.toFixed(1)}%</div>
              </div>
            </div>

            <DashboardCharts stats={stats} />

            <div className="card" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <h3 style={{ marginBottom: '1.25rem', color: '#ffffff', fontWeight: '600', fontSize: '1.125rem', letterSpacing: '-0.02em' }}>About the Metrics</h3>
              <ul style={{ lineHeight: '1.8', color: 'rgba(255, 255, 255, 0.7)', paddingLeft: '1.5rem', fontSize: '1rem' }}>
                <li><strong style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Accuracy:</strong> Overall correctness of the model</li>
                <li><strong style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Precision:</strong> Percentage of predicted fake news that is actually fake</li>
                <li><strong style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Recall:</strong> Percentage of actual fake news that is correctly identified</li>
                <li><strong style={{ color: 'rgba(255, 255, 255, 0.9)' }}>F1 Score:</strong> Harmonic mean of precision and recall</li>
                <li><strong style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Confusion Matrix:</strong> Breakdown of true/false positives and negatives</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </>
  );
}
