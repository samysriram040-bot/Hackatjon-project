'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, CheckCircle, Clock, FileText, Building2, Users } from 'lucide-react';
import StudentRegistration from '@/components/StudentRegistration';
import StudentInfo from '@/components/StudentInfo';
import VerifierPanel from '@/components/VerifierPanel';
import StatsPanel from '@/components/StatsPanel';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'student' | 'verifier' | 'stats'>('student');
  
  // Force show main content in demo mode (when not connected)
  const showContent = true; // Always show content for demo

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Student Identity Blockchain
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Secure Digital Identity Verification
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Demo Mode Banner */}
      {!isConnected && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 dark:from-green-700 dark:to-blue-700 rounded-lg p-4 text-white text-center">
            <p className="font-semibold">🎉 Totally Free - No Registration Required!</p>
            <p className="text-sm mt-1">Experience blockchain technology without any costs</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      {!isConnected && false && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
              Blockchain-Based
              <span className="block text-blue-600 dark:text-blue-400">Student Identity</span>
            </h2>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 dark:text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              A decentralized platform for secure student identity verification.
              Trusted by institutions worldwide.
            </p>
            <div className="mt-10">
              <ConnectButton />
            </div>

            {/* Features Grid */}
            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900/50 card-hover">
                <div className="flex justify-center">
                  <Shield className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Secure & Transparent
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Blockchain technology ensures immutable and transparent records
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900/50 card-hover">
                <div className="flex justify-center">
                  <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Instant Verification
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Verify student credentials in seconds, not days
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900/50 card-hover">
                <div className="flex justify-center">
                  <FileText className="h-12 w-12 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Document Storage
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Store documents securely on IPFS with encrypted access
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md dark:shadow-gray-900/50 card-hover">
                <div className="flex justify-center">
                  <Building2 className="h-12 w-12 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Multi-Institution
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Connect with multiple institutions across the globe
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {showContent && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('student')}
                  className={`${
                    activeTab === 'student'
                      ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                >
                  <Users className="h-5 w-5" />
                  <span>Student Portal</span>
                </button>
                <button
                  onClick={() => setActiveTab('verifier')}
                  className={`${
                    activeTab === 'verifier'
                      ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                >
                  <Building2 className="h-5 w-5" />
                  <span>Verifier Panel</span>
                </button>
                <button
                  onClick={() => setActiveTab('stats')}
                  className={`${
                    activeTab === 'stats'
                      ? 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                >
                  <Clock className="h-5 w-5" />
                  <span>Statistics</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'student' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <StudentRegistration />
                <StudentInfo />
              </div>
            )}

            {activeTab === 'verifier' && (
              <div>
                <VerifierPanel />
              </div>
            )}

            {activeTab === 'stats' && (
              <div>
                <StatsPanel />
              </div>
            )}
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
            <p>Built with blockchain technology for secure identity verification</p>
            <p className="mt-2">Powered by Ethereum & IPFS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
