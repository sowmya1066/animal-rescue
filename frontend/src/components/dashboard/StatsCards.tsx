'use client';

import { motion } from 'framer-motion';
import { Dog, AlertTriangle, Home, Percentage } from 'lucide-react';
import { DashboardStats } from '@/types';

interface StatsCardsProps {
  stats: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: 'Total Dogs Detected',
      value: stats.total_dogs,
      icon: Dog,
      color: 'primary',
      bgGradient: 'bg-gradient-primary',
    },
    {
      title: 'Stray Dogs',
      value: stats.stray_dogs,
      icon: AlertTriangle,
      color: 'warning',
      bgGradient: 'bg-gradient-warning',
    },
    {
      title: 'Pet Dogs',
      value: stats.pet_dogs,
      icon: Home,
      color: 'success',
      bgGradient: 'bg-gradient-success',
    },
    {
      title: 'Stray Percentage',
      value: `${Math.round((stats.stray_dogs / stats.total_dogs) * 100)}%`,
      icon: Percentage,
      color: 'info',
      bgGradient: 'bg-gradient-to-r from-blue-500 to-blue-700',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className={`${card.bgGradient} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm font-medium mb-1">
                {card.title}
              </p>
              <p className="text-3xl font-bold text-white">
                {card.value}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <card.icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
