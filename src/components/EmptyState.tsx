import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface EmptyStateProps {
  filter: 'all' | 'active' | 'completed';
}

export const EmptyState: React.FC<EmptyStateProps> = ({ filter }) => {
  const getEmptyStateContent = () => {
    switch (filter) {
      case 'completed':
        return {
          icon: CheckCircle2,
          title: 'No completed tasks yet',
          description: 'Complete some tasks to see them here!'
        };
      case 'active':
        return {
          icon: Sparkles,
          title: 'All caught up!',
          description: 'You have no active tasks. Time to add some new ones!'
        };
      default:
        return {
          icon: Sparkles,
          title: 'Welcome to TaskFlow',
          description: 'Start by adding your first task above. Stay organized and productive!'
        };
    }
  };

  const { icon: Icon, title, description } = getEmptyStateContent();

  return (
    <GlassCard className="p-12 text-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full">
          <Icon size={48} className="text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 max-w-md">{description}</p>
      </div>
    </GlassCard>
  );
};
