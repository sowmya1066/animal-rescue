'use client';

import { useEffect, useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ConditionChartProps {
  data: Record<string, number>;
}

export default function ConditionChart({ data }: ConditionChartProps) {
  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: [
          '#22c55e', // healthy - green
          '#ef4444', // injured - red
          '#f59e0b', // sick - yellow
          '#6b7280', // other - gray
        ],
        borderColor: [
          '#16a34a',
          '#dc2626',
          '#d97706',
          '#4b5563',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-gray-900">Dog Condition Distribution</h3>
      </div>
      <div className="card-body">
        <div className="h-64">
          <Doughnut data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
}
