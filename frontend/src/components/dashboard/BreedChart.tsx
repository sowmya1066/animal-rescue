'use client';

import { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BreedChartProps {
  data: Record<string, number>;
}

export default function BreedChart({ data }: BreedChartProps) {
  // Sort breeds by count and take top 10
  const sortedBreeds = Object.entries(data)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10);

  const chartData = {
    labels: sortedBreeds.map(([breed]) => breed),
    datasets: [
      {
        label: 'Count',
        data: sortedBreeds.map(([,count]) => count),
        backgroundColor: '#3b82f6',
        borderColor: '#2563eb',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ${context.parsed.y} dogs`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 0,
        },
      },
    },
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-gray-900">Top Dog Breeds</h3>
      </div>
      <div className="card-body">
        <div className="h-64">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </div>
  );
}
