import React from 'react';
import { BarChart3, Target, TrendingUp } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface TodoStatsProps {
  stats: {
    total: number;
    active: number;
    completed: number;
  };
}

export const TodoStats: React.FC<TodoStatsProps> = ({ stats }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <GlassCard className="p-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-xl">
            <BarChart3 className="text-blue-600" size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            <p className="text-sm text-gray-600">Total Tasks</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-orange-500/20 rounded-xl">
            <Target className="text-orange-600" size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{stats.active}</p>
            <p className="text-sm text-gray-600">Active Tasks</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-green-500/20 rounded-xl">
            <TrendingUp className="text-green-600" size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{completionRate}%</p>
            <p className="text-sm text-gray-600">Completion Rate</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
