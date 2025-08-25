import Link from 'next/link';
import { CheckCircle, Clock, Users, BarChart3 } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-8 w-8 text-primary-500" />
              <h1 className="text-2xl font-bold text-gray-900">TaskManager Pro</h1>
            </div>
            <nav className="flex space-x-4">
              <Link href="/auth/login" className="btn-secondary">
                Login
              </Link>
              <Link href="/auth/register" className="btn-primary">
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Organize Your Tasks,
            <br />
            <span className="text-primary-500">Achieve Your Goals</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A modern, intuitive task management system built with Next.js, TypeScript, 
            and MongoDB. Stay organized, boost productivity, and never miss a deadline.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register" className="btn-primary text-lg px-8 py-3">
              Start Managing Tasks
            </Link>
            <Link href="/demo" className="btn-secondary text-lg px-8 py-3">
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Everything you need to stay productive
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="card text-center">
            <CheckCircle className="h-12 w-12 text-primary-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">Task Management</h4>
            <p className="text-gray-600">
              Create, organize, and track your tasks with priorities, categories, and due dates.
            </p>
          </div>
          
          <div className="card text-center">
            <Clock className="h-12 w-12 text-primary-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">Time Tracking</h4>
            <p className="text-gray-600">
              Monitor progress with status updates and deadline management.
            </p>
          </div>
          
          <div className="card text-center">
            <Users className="h-12 w-12 text-primary-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">User Authentication</h4>
            <p className="text-gray-600">
              Secure login system with personal task management and data protection.
            </p>
          </div>
          
          <div className="card text-center">
            <BarChart3 className="h-12 w-12 text-primary-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">Analytics</h4>
            <p className="text-gray-600">
              Track your productivity with detailed statistics and progress reports.
            </p>
          </div>
          
          <div className="card text-center">
            <div className="h-12 w-12 bg-primary-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-xl">TS</span>
            </div>
            <h4 className="text-xl font-semibold mb-2">TypeScript</h4>
            <p className="text-gray-600">
              Built with TypeScript for type safety and better development experience.
            </p>
          </div>
          
          <div className="card text-center">
            <div className="h-12 w-12 bg-green-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-white font-bold text-xl">DB</span>
            </div>
            <h4 className="text-xl font-semibold mb-2">MongoDB</h4>
            <p className="text-gray-600">
              Powered by MongoDB for scalable and flexible data storage.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Built with Modern Technology
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="bg-black text-white p-4 rounded-lg mb-2 font-bold text-xl">Next.js</div>
              <p className="text-gray-600">React Framework</p>
            </div>
            <div>
              <div className="bg-blue-500 text-white p-4 rounded-lg mb-2 font-bold text-xl">TypeScript</div>
              <p className="text-gray-600">Type Safety</p>
            </div>
            <div>
              <div className="bg-green-500 text-white p-4 rounded-lg mb-2 font-bold text-xl">MongoDB</div>
              <p className="text-gray-600">Database</p>
            </div>
            <div>
              <div className="bg-cyan-500 text-white p-4 rounded-lg mb-2 font-bold text-xl">Tailwind</div>
              <p className="text-gray-600">CSS Framework</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-primary-500 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to get organized?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who have improved their productivity with our task management system.
          </p>
          <Link href="/auth/register" className="bg-white text-primary-500 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-block">
            Start Free Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <CheckCircle className="h-6 w-6" />
            <span className="font-bold">TaskManager Pro</span>
          </div>
          <p className="text-gray-400">
            Built with Next.js, TypeScript, MongoDB, and Tailwind CSS
          </p>
          <p className="text-gray-400 mt-2">
            © 2025 TaskManager Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
