import React from 'react';
import { CheckSquare, Sparkles } from 'lucide-react';
import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { TodoFilters } from './components/TodoFilters';
import { TodoStats } from './components/TodoStats';
import { EmptyState } from './components/EmptyState';
import { GlassCard } from './components/GlassCard';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    stats
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 font-['Inter',sans-serif]">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-pink-400/20 to-yellow-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <GlassCard className="p-8 mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                <CheckSquare className="text-white" size={32} />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TaskFlow
              </h1>
            </div>
            <p className="text-gray-600 text-lg">
              Beautiful task management with glassmorphism design
            </p>
          </GlassCard>
        </div>

        {/* Stats */}
        <TodoStats stats={stats} />

        {/* Add Todo */}
        <TodoInput onAdd={addTodo} />

        {/* Filters */}
        <TodoFilters
          filter={filter}
          onFilterChange={setFilter}
          stats={stats}
          onClearCompleted={clearCompleted}
        />

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <GlassCard className="p-6">
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Sparkles size={16} />
              <span className="text-sm">
                Built with React, TypeScript, and Tailwind CSS
              </span>
              <Sparkles size={16} />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export default App;
