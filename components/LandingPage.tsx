'use client';

import { useState } from 'react';
import { Users, Building2, Shield, BookOpen, GraduationCap, Eye } from 'lucide-react';

interface LandingPageProps {
  onSelectRole: (role: 'student' | 'institution') => void;
}

export default function LandingPage({ onSelectRole }: LandingPageProps) {
  const [showInstitutionLogin, setShowInstitutionLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({
    registrationNumber: '',
    password: '',
  });

  const handleInstitutionClick = () => {
    setShowInstitutionLogin(true);
  };

  const handleStudentClick = () => {
    onSelectRole('student');
  };

  const handleInstitutionLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.registrationNumber && loginForm.password) {
      // Demo mode - accept any credentials
      alert(`🎓 Institution Login Successful!\n\nWelcome, ${loginForm.registrationNumber}\n\nIn demo mode, any credentials are accepted.`);
      onSelectRole('institution');
    } else {
      alert('Please enter both registration number and password');
    }
  };

  const handleBackToChoice = () => {
    setShowInstitutionLogin(false);
    setLoginForm({ registrationNumber: '', password: '' });
  };

  if (showInstitutionLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-blue-600 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Building2 className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Institution Login
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Access the verifier panel and manage student verifications
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <form onSubmit={handleInstitutionLogin} className="space-y-4">
              <div>
                <label htmlFor="registrationNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Institution Registration Number
                </label>
                <input
                  type="text"
                  id="registrationNumber"
                  value={loginForm.registrationNumber}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, registrationNumber: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
                  placeholder="Enter your institution registration number"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <Shield className="h-5 w-5 mr-2" />
                Login as Institution
              </button>
            </form>

            <div className="mt-4 text-center">
              <button
                onClick={handleBackToChoice}
                className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
              >
                ← Back to role selection
              </button>
            </div>
          </div>

          {/* Demo Notice */}
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center">
              <Eye className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mr-2" />
              <div className="text-sm">
                <p className="text-yellow-800 dark:text-yellow-200 font-semibold">Demo Mode</p>
                <p className="text-yellow-700 dark:text-yellow-300">Any registration number and password will be accepted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center">
        {/* Header */}
        <div className="mb-12">
          <div className="bg-blue-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Shield className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Welcome to
          </h1>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
            Student Identity Blockchain
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Secure, decentralized identity verification for students and institutions worldwide
          </p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Student Option */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <Users className="h-10 w-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Student Portal
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Register your identity, upload documents, and get verified by institutions.
              Your credentials are stored securely on the blockchain.
            </p>
            <ul className="text-left text-sm text-gray-600 dark:text-gray-400 mb-8 space-y-2">
              <li className="flex items-center">
                <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2" />
                Register your student identity
              </li>
              <li className="flex items-center">
                <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2" />
                Upload verification documents
              </li>
              <li className="flex items-center">
                <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2" />
                Get verified by institutions
              </li>
            </ul>
            <button
              onClick={handleStudentClick}
              className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <Users className="h-5 w-5 mr-2" />
              Continue as Student
            </button>
          </div>

          {/* Institution Option */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-600">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <Building2 className="h-10 w-10 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Institution Panel
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Verify student identities, review documents, and manage verification processes.
              Secure access for authorized institutions only.
            </p>
            <ul className="text-left text-sm text-gray-600 dark:text-gray-400 mb-8 space-y-2">
              <li className="flex items-center">
                <Eye className="h-4 w-4 text-purple-600 dark:text-purple-400 mr-2" />
                Review student applications
              </li>
              <li className="flex items-center">
                <Shield className="h-4 w-4 text-purple-600 dark:text-purple-400 mr-2" />
                Verify document authenticity
              </li>
              <li className="flex items-center">
                <Building2 className="h-4 w-4 text-purple-600 dark:text-purple-400 mr-2" />
                Manage verification workflows
              </li>
            </ul>
            <button
              onClick={handleInstitutionClick}
              className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-purple-600 dark:bg-purple-500 hover:bg-purple-700 dark:hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
            >
              <Building2 className="h-5 w-5 mr-2" />
              Login as Institution
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
              <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Secure</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Blockchain technology ensures immutable records
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
              <Eye className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Transparent</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              All verification processes are auditable
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Decentralized</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              No single point of failure or control
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
