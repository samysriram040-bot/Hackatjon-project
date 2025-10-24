'use client';

import { Users, Building2, CheckCircle, TrendingUp, Award } from 'lucide-react';
import { useStudents } from '@/contexts/StudentsContext';

export default function StatsPanel() {
  const { students, getVerifiedStudents, getUnverifiedStudents } = useStudents();

  // Calculate real statistics from local data
  const totalStudents = students.length;
  const verifiedStudents = getVerifiedStudents().length;
  const pendingStudents = getUnverifiedStudents().length;
  const verificationRate = totalStudents > 0 
    ? Math.round((verifiedStudents / totalStudents) * 100)
    : 0;

  const stats = [
    {
      name: 'Total Students',
      value: totalStudents.toString(),
      description: 'Registered in system',
      icon: Users,
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      name: 'Verified Students',
      value: verifiedStudents.toString(),
      description: 'Approved & verified',
      icon: CheckCircle,
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      name: 'Pending Verification',
      value: pendingStudents.toString(),
      description: 'Awaiting approval',
      icon: Building2,
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
    },
    {
      name: 'Verification Rate',
      value: `${verificationRate}%`,
      description: 'Overall success rate',
      icon: TrendingUp,
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <div className="flex items-center">
            <Award className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3" />
            <div>
              <p className="text-sm text-blue-900 dark:text-blue-100 font-semibold">
                📊 Live Statistics - Real-time Data
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                Statistics update automatically as you register and verify students
              </p>
            </div>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <TrendingUp className="h-6 w-6 mr-2 text-blue-600 dark:text-blue-400" />
          Platform Statistics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.name}
                className={`${stat.bgColor} dark:bg-gray-700/50 rounded-lg p-6 card-hover border-2 border-transparent hover:border-current`}
              >
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {stat.name}
                    </p>
                    <Icon className={`h-8 w-8 ${stat.iconColor}`} />
                  </div>
                  <p className={`text-4xl font-bold ${stat.iconColor}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          About This Platform
        </h3>
        <div className="prose max-w-none text-gray-600 dark:text-gray-300">
          <p>
            This blockchain-based student identity verification system provides a secure,
            transparent, and decentralized way to manage and verify student credentials.
          </p>
          <ul className="mt-4 space-y-2">
            <li>Immutable records stored on the Ethereum blockchain</li>
            <li>Decentralized document storage using IPFS</li>
            <li>Multi-institution verification support</li>
            <li>Transparent verification history</li>
            <li>Secure wallet-based authentication</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
