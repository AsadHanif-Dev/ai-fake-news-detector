'use client';

import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { DashboardStats } from '@/types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface DashboardChartsProps {
  stats: DashboardStats;
}

export default function DashboardCharts({ stats }: DashboardChartsProps) {
  // Classification Distribution Pie Chart
  const pieData = {
    labels: ['Reliable', 'Misleading', 'Fake'],
    datasets: [
      {
        label: 'Articles',
        data: [stats.reliableCount, stats.misleadingCount, stats.fakeCount],
        backgroundColor: [
          '#22c55e',
          '#f59e0b', 
          '#dc2626',
        ],
        borderColor: [
          '#ffffff',
          '#ffffff',
          '#ffffff',
        ],
        borderWidth: 2,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          font: {
            size: 13,
            family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          },
          color: 'rgba(255, 255, 255, 0.8)',
          padding: 15,
          usePointStyle: true,
        },
      },
      title: {
        display: false,
      },
    },
  };

  // Performance Metrics Bar Chart
  const barData = {
    labels: ['Accuracy', 'Precision', 'Recall', 'F1 Score'],
    datasets: [
      {
        label: 'Performance (%)',
        data: [stats.accuracy, stats.precision, stats.recall, stats.f1Score],
        backgroundColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 0,
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
          font: {
            size: 12,
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.8)',
          font: {
            size: 13,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
  };

  // Confusion Matrix Bar Chart
  const confusionData = {
    labels: ['True Positive', 'False Positive', 'True Negative', 'False Negative'],
    datasets: [
      {
        label: 'Count',
        data: [
          stats.confusionMatrix.truePositive,
          stats.confusionMatrix.falsePositive,
          stats.confusionMatrix.trueNegative,
          stats.confusionMatrix.falseNegative,
        ],
        backgroundColor: [
          '#22c55e',
          '#dc2626',
          '#22c55e',
          '#dc2626',
        ],
        borderColor: [
          '#22c55e',
          '#dc2626',
          '#22c55e',
          '#dc2626',
        ],
        borderWidth: 0,
        borderRadius: 6,
      },
    ],
  };

  const confusionOptions = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
          font: {
            size: 12,
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.8)',
          font: {
            size: 13,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
  };

  return (
    <>
      <div className="chart-container">
        <h2>Classification Distribution</h2>
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>

      <div className="chart-container">
        <h2>Performance Metrics</h2>
        <Bar data={barData} options={barOptions} />
      </div>

      <div className="chart-container">
        <h2>Confusion Matrix</h2>
        <Bar data={confusionData} options={confusionOptions} />
        <p style={{ marginTop: '1rem', color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.875rem', textAlign: 'center' }}>
          Based on mock ground truth data for demonstration purposes
        </p>
      </div>
    </>
  );
}
