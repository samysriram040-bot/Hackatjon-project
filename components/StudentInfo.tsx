'use client';

import { useEffect } from 'react';

import { useAccount, useContractRead } from 'wagmi';
import { Shield, CheckCircle, XCircle, Clock, FileText, User, Mail, Building2, Hash, Loader2, Download } from 'lucide-react';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/utils/contract';
import { formatDate } from '@/utils/helpers';

// Demo data for testing
const DEMO_MODE = true;
const DEMO_STUDENT = {
  name: 'John Doe',
  email: 'john.doe@university.edu',
  institution: 'Massachusetts Institute of Technology',
  studentId: 'MIT2024001',
  isVerified: true,
  createdAt: Math.floor(Date.now() / 1000) - 86400 * 30, // 30 days ago
  documentHash: 'QmYwAPJzv5CZsnAzt8auVZRn215e3J1m6WcHrXsVh2jJxx',
  verifiedBy: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0',
  verifiedAt: Math.floor(Date.now() / 1000) - 86400 * 15, // 15 days ago
  documentType: 'PDF',
};

export default function StudentInfo() {
  const { address } = useAccount();

  const { data: studentData, isLoading, refetch } = useContractRead({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'getStudent',
    args: [address || '0x0000000000000000000000000000000000000000'],
    watch: true,
    enabled: !DEMO_MODE && !!address,
  });

  const { data: isRegistered } = useContractRead({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'isRegisteredStudent',
    args: [address || '0x0000000000000000000000000000000000000000'],
    watch: true,
    enabled: !DEMO_MODE && !!address,
  });

  useEffect(() => {
    if (address) {
      refetch();
    }
  }, [address, refetch]);

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-blue-400" />
        </div>
      </div>
    );
  }

  if (!isRegistered && !DEMO_MODE) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center py-12">
          <User className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No Student Record Found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Register as a student to view your information
          </p>
        </div>
      </div>
    );
  }

  const displayData = studentData as unknown as any[];

  const name = displayData?.[0] || DEMO_STUDENT.name;
  const email = displayData?.[1] || DEMO_STUDENT.email;
  const institution = displayData?.[2] || DEMO_STUDENT.institution;
  const studentId = displayData?.[3] || DEMO_STUDENT.studentId;
  const isVerified = displayData?.[4] ?? DEMO_STUDENT.isVerified;
  const createdAt = displayData?.[5] || DEMO_STUDENT.createdAt;
  const documentHash = displayData?.[6] || DEMO_STUDENT.documentHash;
  const verifiedBy = displayData?.[7] || DEMO_STUDENT.verifiedBy;
  const verifiedAt = displayData?.[8] || DEMO_STUDENT.verifiedAt;

  // Document type fallback
  const documentType = displayData?.[9] || 'PDF';

  if (!isRegistered) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center py-12">
          <User className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No Student Record Found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Register as a student to view your information
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      {DEMO_MODE && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
            🎭 Demo Mode - Showing sample verified student profile
          </p>
        </div>
      )}
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <Shield className="h-6 w-6 mr-2 text-blue-600 dark:text-blue-400" />
          Your Identity
        </h2>
        {isVerified ? (
          <span className="flex items-center text-green-600 dark:text-green-400 font-semibold">
            <CheckCircle className="h-5 w-5 mr-1" />
            Verified
          </span>
        ) : (
          <span className="flex items-center text-yellow-600 dark:text-yellow-400 font-semibold">
            <Clock className="h-5 w-5 mr-1" />
            Pending
          </span>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <User className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</p>
            <p className="text-base text-gray-900 dark:text-white font-medium">{name}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <Mail className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email Address</p>
            <p className="text-base text-gray-900 dark:text-white">{email}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <Building2 className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Institution</p>
            <p className="text-base text-gray-900 dark:text-white">{institution}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <Hash className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Student ID</p>
            <p className="text-base text-gray-900 dark:text-white font-mono">{studentId}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <Clock className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Registration Date</p>
            <p className="text-base text-gray-900 dark:text-white">{formatDate(createdAt)}</p>
          </div>
        </div>

        {documentHash && (
          <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <FileText className="h-5 w-5 text-gray-500 dark:text-gray-400 mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Document</p>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      if (documentHash.startsWith('data:')) {
                        // Download the file
                        const link = document.createElement('a');
                        link.href = documentHash;
                        link.download = `${name}_${documentType}_document`;
                        link.click();
                      } else {
                        alert('📥 Demo Mode: Document download\n\nIn production, this would download the file from IPFS.');
                      }
                    }}
                    className="px-3 py-1 bg-green-600 dark:bg-green-500 text-white text-xs rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors flex items-center space-x-1"
                  >
                    <Download className="h-3 w-3" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600 p-4">
                <div className="w-full h-96 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 overflow-hidden">
                  {documentHash.startsWith('data:') ? (
                    documentHash.includes('image') ? (
                      <div className="text-center">
                        <img
                          src={documentHash}
                          alt="Document"
                          className="max-w-full max-h-80 object-contain rounded-lg shadow-lg"
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Image Document</p>
                      </div>
                    ) : (
                      <iframe
                        src={documentHash}
                        className="w-full h-full border-0 rounded-lg"
                        title="Document Viewer"
                      />
                    )
                  ) : (
                    <div className="text-center">
                      <FileText className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Demo Mode</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                        IPFS: {documentHash.slice(0, 20)}...
                      </p>
                    </div>
                  )}
                </div>

                {/* Document Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-4">
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded">
                      {documentType}
                    </span>
                    <span>
                      Uploaded {Math.floor((Date.now() / 1000 - createdAt) / 86400)} days ago
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        if (documentHash.startsWith('data:')) {
                          // Create a new window with the image/document
                          const newWindow = window.open('', '_blank');
                          if (newWindow) {
                            newWindow.document.write(`
                              <!DOCTYPE html>
                              <html>
                              <head>
                                <title>${name} - ${documentType}</title>
                                <style>
                                  body { margin: 0; padding: 20px; background: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
                                  img { max-width: 100%; height: auto; box-shadow: 0 4px 6px rgba(0,0,0,0.1); background: white; padding: 10px; }
                                  iframe { width: 100%; height: 100vh; border: none; }
                                </style>
                              </head>
                              <body>
                                ${documentHash.includes('image')
                                  ? `<img src="${documentHash}" alt="Document" />`
                                  : `<iframe src="${documentHash}"></iframe>`
                                }
                              </body>
                              </html>
                            `);
                            newWindow.document.close();
                          }
                        } else {
                          alert('📄 Demo Mode: Full Screen View\n\nIn production, this would display your actual document from IPFS.\n\nIPFS Hash: ' + documentHash);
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
          </div>
        )}

        {isVerified && verifiedBy !== '0x0000000000000000000000000000000000000000' && (
          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-sm font-medium text-green-800 dark:text-green-200">Verified By</p>
            <p className="text-sm text-green-700 dark:text-green-300 font-mono mt-1">
              {verifiedBy.substring(0, 6)}...{verifiedBy.substring(38)}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Wallet Address:</strong>{' '}
          <span className="font-mono">{address?.substring(0, 6)}...{address?.substring(38)}</span>
        </p>
      </div>
    </div>
  );
}
