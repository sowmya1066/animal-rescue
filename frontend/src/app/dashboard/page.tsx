'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  RefreshCw, 
  Download, 
  FileText, 
  Database,
  TrendingUp,
  AlertTriangle,
  Home,
  Percentage
} from 'lucide-react';
import { DashboardStats, DogRecord } from '@/types';
import { apiClient } from '@/lib/api';
import { formatDate, formatConfidence, getConditionBadgeClass, getTypeBadgeClass } from '@/lib/utils';
import StatsCards from '@/components/dashboard/StatsCards';
import ConditionChart from '@/components/dashboard/ConditionChart';
import BreedChart from '@/components/dashboard/BreedChart';
import RecentRecords from '@/components/dashboard/RecentRecords';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      const data = await apiClient.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadStats();
  };

  const handleGenerateReport = async (type: 'pdf' | 'csv') => {
    try {
      const blob = await apiClient.generateReport(type);
      const filename = `stray_dog_report_${new Date().toISOString().split('T')[0]}.${type}`;
      apiClient.downloadReport(blob, filename);
      toast.success(`${type.toUpperCase()} report generated successfully!`);
    } catch (error) {
      console.error('Failed to generate report:', error);
      toast.error('Failed to generate report');
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Dashboard & Analytics
                  </h1>
                </div>
              </div>
            </div>
            <nav className="flex space-x-8">
              <a
                href="/"
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Upload
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <StatsCards stats={stats} />
          </motion.div>
        )}

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ConditionChart data={stats?.condition_stats || {}} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <BreedChart data={stats?.breed_stats || {}} />
          </motion.div>
        </div>

        {/* Recent Records and Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <RecentRecords records={stats?.recent_records || []} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-6"
          >
            {/* Actions Card */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Actions</h3>
              </div>
              <div className="card-body space-y-4">
                <button
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                  {refreshing ? 'Refreshing...' : 'Refresh Data'}
                </button>

                <button
                  onClick={() => handleGenerateReport('pdf')}
                  className="btn-danger w-full flex items-center justify-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate PDF Report
                </button>

                <button
                  onClick={() => handleGenerateReport('csv')}
                  className="btn-warning w-full flex items-center justify-center"
                >
                  <Database className="w-4 h-4 mr-2" />
                  Generate CSV Report
                </button>

                <a
                  href="/"
                  className="btn-outline w-full flex items-center justify-center"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New Image
                </a>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">Quick Stats</h3>
              </div>
              <div className="card-body space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Stray Percentage</span>
                  <span className="text-lg font-semibold text-warning-600">
                    {stats ? Math.round((stats.stray_dogs / stats.total_dogs) * 100) : 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Most Common Breed</span>
                  <span className="text-sm font-medium text-gray-900">
                    {stats && Object.keys(stats.breed_stats).length > 0
                      ? Object.entries(stats.breed_stats).sort(([,a], [,b]) => b - a)[0][0]
                      : 'N/A'
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Healthy Dogs</span>
                  <span className="text-sm font-medium text-success-600">
                    {stats?.condition_stats.healthy || 0}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
