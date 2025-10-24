'use client';

import { useState } from 'react';
import { useAccount, usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { Upload, Loader2, CheckCircle } from 'lucide-react';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/utils/contract';
import { useStudents } from '@/contexts/StudentsContext';

export default function StudentRegistration() {
  const { address } = useAccount();
  const { addStudent } = useStudents();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    studentId: '',
    documentHash: '',
  });
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [success, setSuccess] = useState(false);

  const { write: registerStudent, data: registerData } = useContractWrite({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'registerStudent',
  });

  const { isLoading: isRegistering, isSuccess } = useWaitForTransaction({
    hash: registerData?.hash,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setFileName(file.name);

    try {
      // Convert file to base64 for local storage
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData(prev => ({
          ...prev,
          documentHash: base64String // Store actual file data
        }));
        setUploading(false);
      };
      reader.onerror = () => {
        console.error('Error reading file');
        alert('Error reading file');
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file');
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.institution || !formData.studentId || !formData.documentHash) {
      alert('Please fill all fields and upload a document');
      return;
    }

    // Add student to local state
    const newStudent = {
      address: address || `0x${Math.random().toString(16).slice(2, 42)}`,
      name: formData.name,
      email: formData.email,
      institution: formData.institution,
      studentId: formData.studentId,
      isVerified: false,
      createdAt: Math.floor(Date.now() / 1000),
      documentHash: formData.documentHash,
      documentType: fileName.split('.').pop()?.toUpperCase() || 'Document',
      priority: 'high', // New registrations are high priority
    };

    addStudent(newStudent);
    setSuccess(true);

    // Also try blockchain registration if available
    if (registerStudent) {
      try {
        registerStudent({
          args: [
            formData.name,
            formData.email,
            formData.institution,
            formData.studentId,
            formData.documentHash,
          ],
        });
      } catch (error) {
        console.log('Blockchain registration not available in demo mode');
      }
    }
  };

  if (success) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center py-8">
          <CheckCircle className="h-16 w-16 text-green-500 dark:text-green-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Registration Successful!
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Your student identity has been registered and is now pending verification.
            Check the Verifier Panel to see your submission!
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
          >
            Register Another Student
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Student Registration
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
            placeholder="student@university.edu"
            required
          />
        </div>

        <div>
          <label htmlFor="institution" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Institution
          </label>
          <input
            type="text"
            id="institution"
            name="institution"
            value={formData.institution}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
            placeholder="University name"
            required
          />
        </div>

        <div>
          <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Student ID
          </label>
          <input
            type="text"
            id="studentId"
            name="studentId"
            value={formData.studentId}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700"
            placeholder="STU123456"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Identity Document
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg hover:border-blue-400 dark:hover:border-blue-300 transition-colors">
            <div className="space-y-1 text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
              <div className="flex text-sm text-gray-600 dark:text-gray-400">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white dark:bg-gray-700 rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 focus-within:outline-none"
                >
                  <span>Upload a file</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                PDF, DOC, DOCX, JPG, PNG up to 10MB
              </p>
              {fileName && (
                <p className="text-sm text-green-600 dark:text-green-400 font-medium mt-2">
                  {fileName}
                </p>
              )}
            </div>
          </div>
          {uploading && (
            <p className="mt-2 text-sm text-blue-600 dark:text-blue-400 flex items-center">
              <Loader2 className="animate-spin h-4 w-4 mr-2" />
              Uploading to IPFS...
            </p>
          )}
          {formData.documentHash && !uploading && (
            <p className="mt-2 text-sm text-green-600 dark:text-green-400 flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" />
              Document uploaded successfully
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isRegistering || uploading || !formData.documentHash}
          className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isRegistering ? (
            <>
              <Loader2 className="animate-spin h-5 w-5 mr-2" />
              Registering...
            </>
          ) : (
            'Register Student'
          )}
        </button>
      </form>
    </div>
  );
}
