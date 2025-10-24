'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Search, CheckCircle, XCircle, Building2, Shield, FileText, User, Mail, Calendar, Clock, Eye, Download, Filter } from 'lucide-react';
import { formatDate } from '@/utils/helpers';
import { useStudents } from '@/contexts/StudentsContext';

// Demo mode - You are a verifier/admin
const DEMO_MODE = true;
const DEMO_VERIFIER = {
  institutionName: 'Harvard University',
  isActive: true,
  verificationCount: 147,
};

export default function VerifierPanel() {
  const { address } = useAccount();
  const { getUnverifiedStudents, verifyStudent, rejectStudent } = useStudents();
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const isActiveVerifier = DEMO_MODE ? true : false;
  const displayVerifierInfo = DEMO_MODE ? DEMO_VERIFIER : null;

  const [justVerified, setJustVerified] = useState<string | null>(null);
  const [justRejected, setJustRejected] = useState<string | null>(null);
  const [verifiedCount, setVerifiedCount] = useState<number>(0);

  const handleVerify = (studentAddress: string) => {
    verifyStudent(studentAddress);
    setJustVerified(studentAddress);
    setVerifiedCount(prev => prev + 1); // Increment verified count
    setSelectedStudent(null);
    
    // Show success message
    setTimeout(() => {
      alert('✅ Student Verified Successfully!\n\nThe student has been approved and removed from pending list.');
      setJustVerified(null);
    }, 100);
  };

  const handleReject = (studentAddress: string) => {
    rejectStudent(studentAddress);
    setJustRejected(studentAddress);
    setSelectedStudent(null);
    
    // Show rejection message
    setTimeout(() => {
      alert('❌ Student Rejected\n\nThe student has been removed from the system.');
      setJustRejected(null);
    }, 100);
  };

  const PENDING_STUDENTS = getUnverifiedStudents();

  const filteredStudents = PENDING_STUDENTS.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || student.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-300 dark:border-red-700';
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700';
      case 'low': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-300 dark:border-green-700';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 border-gray-300 dark:border-gray-600';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return '🔴 High Priority';
      case 'medium': return '🟡 Medium';
      case 'low': return '🟢 Low';
      default: return 'Normal';
    }
  };

  return (
    <div className="space-y-6">
      {/* Verifier Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
              <Shield className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Verifier Dashboard</h1>
              <p className="text-blue-100">{displayVerifierInfo?.institutionName}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{displayVerifierInfo?.verificationCount}</div>
            <div className="text-sm text-blue-100">Total Verifications</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border-l-4 border-yellow-500 dark:border-yellow-400">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending Reviews</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{filteredStudents.length}</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500 dark:text-yellow-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border-l-4 border-green-500 dark:border-green-400">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Verified Today</p>
              <p className="text-2xl font-bold text-green-900 dark:text-green-400">
                {verifiedCount}
              </p>
              {verifiedCount > 0 && (
                <p className="text-xs text-green-600 dark:text-green-300 font-semibold mt-1">
                  +{verifiedCount} verified ✓
                </p>
              )}
            </div>
            <CheckCircle className="h-8 w-8 text-green-500 dark:text-green-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border-l-4 border-red-500 dark:border-red-400">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">High Priority</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {PENDING_STUDENTS.filter(s => s.priority === 'high').length}
              </p>
            </div>
            <FileText className="h-8 w-8 text-red-500 dark:text-red-400" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border-l-4 border-blue-500 dark:border-blue-400">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Response Time</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">2.3h</p>
            </div>
            <Building2 className="h-8 w-8 text-blue-500 dark:text-blue-400" />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search by name, email, or student ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterPriority('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterPriority === 'all'
                  ? 'bg-blue-600 text-white dark:bg-blue-500 dark:text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterPriority('high')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterPriority === 'high'
                  ? 'bg-red-600 text-white dark:bg-red-500 dark:text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              High
            </button>
            <button
              onClick={() => setFilterPriority('medium')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterPriority === 'medium'
                  ? 'bg-yellow-600 text-white dark:bg-yellow-500 dark:text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Medium
            </button>
            <button
              onClick={() => setFilterPriority('low')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterPriority === 'low'
                  ? 'bg-green-600 text-white dark:bg-green-500 dark:text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Low
            </button>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {(justVerified || justRejected) && (
        <div className={`rounded-lg p-4 ${justVerified ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}`}>
          <div className="flex items-center">
            {justVerified ? (
              <>
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✅ Student verified successfully! List updated.
                </p>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
                <p className="text-red-800 dark:text-red-200 font-medium">
                  ❌ Student rejected and removed from system.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Students List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Pending Verifications ({filteredStudents.length})
          </h2>
          {filteredStudents.length === 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              No pending students - All caught up! 🎉
            </p>
          )}
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredStudents.length === 0 ? (
            <div className="p-12 text-center">
              <CheckCircle className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">All Caught Up!</h3>
              <p className="text-gray-500 dark:text-gray-400">No pending verifications at the moment.</p>
            </div>
          ) : (
            filteredStudents.map((student) => (
              <div
                key={student.address}
                className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                onClick={() => setSelectedStudent(student)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{student.name}</h3>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(student.priority)}`}>
                        {getPriorityBadge(student.priority)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Mail className="h-4 w-4 mr-2" />
                        {student.email}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Building2 className="h-4 w-4 mr-2" />
                        {student.institution}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <FileText className="h-4 w-4 mr-2" />
                        ID: {student.studentId}
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Calendar className="h-4 w-4 mr-2" />
                        {formatDate(student.createdAt)}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center space-x-2">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs rounded">
                        {student.documentType}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Document uploaded {Math.floor((Date.now() / 1000 - student.createdAt) / 86400)} days ago
                      </span>
                    </div>
                  </div>

                  <button
                    className="ml-4 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors flex items-center space-x-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedStudent(student);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                    <span>Review</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center p-4 z-50" onClick={() => setSelectedStudent(null)}>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 text-white p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Student Verification Review</h2>
                  <p className="text-blue-100">Review all details before making a decision</p>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 dark:hover:bg-white dark:hover:bg-opacity-10 rounded-full p-2 transition-colors"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Student Info */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700/50 dark:to-blue-900/20 rounded-lg p-6 border border-blue-100 dark:border-blue-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                  Student Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedStudent.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedStudent.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Institution</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedStudent.institution}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Student ID</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedStudent.studentId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Wallet Address</p>
                    <p className="font-mono text-xs text-gray-900 dark:text-gray-300">{selectedStudent.address}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Registration Date</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formatDate(selectedStudent.createdAt)}</p>
                  </div>
                </div>
              </div>

              {/* Document Section */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6 border border-gray-200 dark:border-gray-600">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                  Submitted Document
                </h3>

                {/* Download Button */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded">
                      <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{selectedStudent.documentType}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">IPFS: {selectedStudent.documentHash.slice(0, 20)}...</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (selectedStudent.documentHash.startsWith('data:')) {
                        // Download actual file
                        const link = document.createElement('a');
                        link.href = selectedStudent.documentHash;
                        link.download = `${selectedStudent.name}_${selectedStudent.documentType}`;
                        link.click();
                      } else {
                        alert('📥 Demo Mode: Document download\n\nIn production, this would download the file from IPFS.');
                      }
                    }}
                    className="px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors flex items-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                </div>

                {/* Embedded PDF Viewer */}
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-4">
                  <div className="w-full h-96 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 overflow-hidden">
                    {selectedStudent.documentHash.startsWith('data:') ? (
                      selectedStudent.documentHash.includes('image') ? (
                        <div className="text-center">
                          <img
                            src={selectedStudent.documentHash}
                            alt="Document"
                            className="max-w-full max-h-80 object-contain rounded-lg shadow-lg"
                          />
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Image Document</p>
                        </div>
                      ) : (
                        <iframe
                          src={selectedStudent.documentHash}
                          className="w-full h-full border-0 rounded-lg"
                          title="Document Viewer"
                        />
                      )
                    ) : (
                      <div className="text-center">
                        <FileText className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Demo Mode</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                          IPFS: {selectedStudent.documentHash.slice(0, 20)}...
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Document Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-4">
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded">
                        {selectedStudent.documentType}
                      </span>
                      <span>
                        Uploaded {Math.floor((Date.now() / 1000 - selectedStudent.createdAt) / 86400)} days ago
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          if (selectedStudent.documentHash.startsWith('data:')) {
                            // Create a new window with the image/document
                            const newWindow = window.open('', '_blank');
                            if (newWindow) {
                              newWindow.document.write(`
                                <!DOCTYPE html>
                                <html>
                                <head>
                                  <title>${selectedStudent.name} - ${selectedStudent.documentType}</title>
                                  <style>
                                    body { margin: 0; padding: 20px; background: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
                                    img { max-width: 100%; height: auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1); background: white; padding: 10px; }
                                    iframe { width: 100%; height: 100vh; border: none; }
                                  </style>
                                </head>
                                <body>
                                  ${selectedStudent.documentHash.includes('image')
                                    ? `<img src="${selectedStudent.documentHash}" alt="Document" />`
                                    : `<iframe src="${selectedStudent.documentHash}"></iframe>`
                                  }
                                </body>
                                </html>
                              `);
                              newWindow.document.close();
                            }
                          } else {
                            alert('📄 Demo Mode: Full Screen View\n\nIn production, this would display the actual document from IPFS.\n\nDocument Type: ' + selectedStudent.documentType + '\nIPFS Hash: ' + selectedStudent.documentHash);
                          }
                        }}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                      >
                        Full View
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => {
                    if (confirm(`Are you sure you want to REJECT ${selectedStudent.name}?\n\nThis action will remove them from the system.`)) {
                      handleReject(selectedStudent.address);
                    }
                  }}
                  className="px-6 py-3 bg-red-600 dark:bg-red-500 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition-colors flex items-center space-x-2 font-semibold"
                >
                  <XCircle className="h-5 w-5" />
                  <span>Reject</span>
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Verify and approve ${selectedStudent.name} from ${selectedStudent.institution}?\n\nThis will mark them as officially verified.`)) {
                      handleVerify(selectedStudent.address);
                    }
                  }}
                  className="px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors flex items-center space-x-2 font-semibold"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span>Verify & Approve</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
