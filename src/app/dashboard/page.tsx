'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Plus, 
  LogOut, 
  User,
  BarChart3,
  Calendar,
  Filter
} from 'lucide-react';

interface User {
  _id: string;
  name: string;
  email: string;
}

interface TaskStats {
  status: {
    pending: number;
    'in-progress': number;
    completed: number;
  };
  priority: {
    low: number;
    medium: number;
    high: number;
  };
  total: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/auth/login');
      return;
    }

    setUser(JSON.parse(userData));
    
    // Fetch task statistics
    fetchStats(token);
  }, [router]);

  const fetchStats = async (token: string) => {
    try {
      const response = await fetch('/api/tasks/stats', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <CheckCircle className="h-8 w-8 text-primary-500" />
                <span className="text-xl font-bold text-gray-900">TaskManager Pro</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's an overview of your tasks.</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <Link href="/tasks/new" className="btn-primary flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create Task</span>
            </Link>
            <Link href="/tasks" className="btn-secondary flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>View All Tasks</span>
            </Link>
            <Link href="/tasks?status=pending" className="btn-secondary flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Pending Tasks</span>
            </Link>
          </div>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Tasks */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Tasks</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            {/* Pending Tasks */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.status.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
            </div>

            {/* In Progress */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.status['in-progress']}</p>
                </div>
                <AlertCircle className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            {/* Completed */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{stats.status.completed}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </div>
          </div>
        )}

        {/* Priority Breakdown */}
        {stats && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks by Priority</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">High Priority</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.priority.high}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Medium Priority</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.priority.medium}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Low Priority</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{stats.priority.low}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-3">
                {stats.categories && stats.categories.length > 0 ? (
                  stats.categories.map((category: any, index: number) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{category.name}</span>
                      <span className="text-sm font-semibold text-gray-900">{category.count}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No categories yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Recent Activity / Quick Start */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Start</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Link 
              href="/tasks/new" 
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors group"
            >
              <div className="text-center">
                <Plus className="h-8 w-8 text-gray-400 group-hover:text-primary-500 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900">Create Your First Task</h4>
                <p className="text-sm text-gray-600 mt-1">Start organizing your work</p>
              </div>
            </Link>

            <Link 
              href="/tasks" 
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors group"
            >
              <div className="text-center">
                <BarChart3 className="h-8 w-8 text-gray-400 group-hover:text-primary-500 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900">View All Tasks</h4>
                <p className="text-sm text-gray-600 mt-1">See your task list</p>
              </div>
            </Link>

            <Link 
              href="/profile" 
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors group"
            >
              <div className="text-center">
                <User className="h-8 w-8 text-gray-400 group-hover:text-primary-500 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900">Profile Settings</h4>
                <p className="text-sm text-gray-600 mt-1">Manage your account</p>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
