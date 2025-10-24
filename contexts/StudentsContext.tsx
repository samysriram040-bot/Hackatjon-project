'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface Student {
  address: string;
  name: string;
  email: string;
  institution: string;
  studentId: string;
  isVerified: boolean;
  createdAt: number;
  documentHash: string;
  documentType: string;
  priority: string;
}

interface StudentsContextType {
  students: Student[];
  addStudent: (student: Student) => void;
  verifyStudent: (address: string) => void;
  rejectStudent: (address: string) => void;
  getUnverifiedStudents: () => Student[];
  getVerifiedStudents: () => Student[];
}

const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

// Initial demo students
const INITIAL_STUDENTS: Student[] = [
  {
    address: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
    name: 'Alice Johnson',
    email: 'alice.johnson@stanford.edu',
    institution: 'Stanford University',
    studentId: 'STAN2024002',
    isVerified: false,
    createdAt: Math.floor(Date.now() / 1000) - 86400 * 2,
    documentHash: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco',
    documentType: 'Transcript',
    priority: 'high',
  },
  {
    address: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC',
    name: 'Bob Smith',
    email: 'bob.smith@mit.edu',
    institution: 'Massachusetts Institute of Technology',
    studentId: 'MIT2024003',
    isVerified: false,
    createdAt: Math.floor(Date.now() / 1000) - 86400 * 5,
    documentHash: 'QmYwAPJzv5CZsnAzt8auVZRn215e3J1m6WcHrXsVh2jJxx',
    documentType: 'ID Card',
    priority: 'medium',
  },
  {
    address: '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
    name: 'Carol Williams',
    email: 'carol.w@berkeley.edu',
    institution: 'UC Berkeley',
    studentId: 'UCB2024004',
    isVerified: false,
    createdAt: Math.floor(Date.now() / 1000) - 86400 * 1,
    documentHash: 'QmZ4tDuvesekSs4qM5ZBKpXiZGun7S2CYtEZRB3DYXkjGx',
    documentType: 'Enrollment Letter',
    priority: 'high',
  },
];

export function StudentsProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<Student[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load from localStorage
    const saved = localStorage.getItem('students');
    if (saved) {
      setStudents(JSON.parse(saved));
    } else {
      setStudents(INITIAL_STUDENTS);
    }
  }, []);

  useEffect(() => {
    if (mounted && students.length > 0) {
      // Save to localStorage
      localStorage.setItem('students', JSON.stringify(students));
    }
  }, [students, mounted]);

  const addStudent = (student: Student) => {
    setStudents(prev => [student, ...prev]);
  };

  const verifyStudent = (address: string) => {
    setStudents(prev =>
      prev.map(s =>
        s.address === address ? { ...s, isVerified: true } : s
      )
    );
  };

  const rejectStudent = (address: string) => {
    setStudents(prev => prev.filter(s => s.address !== address));
  };

  const getUnverifiedStudents = () => {
    return students.filter(s => !s.isVerified);
  };

  const getVerifiedStudents = () => {
    return students.filter(s => s.isVerified);
  };

  return (
    <StudentsContext.Provider
      value={{
        students,
        addStudent,
        verifyStudent,
        rejectStudent,
        getUnverifiedStudents,
        getVerifiedStudents,
      }}
    >
      {children}
    </StudentsContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentsContext);
  if (context === undefined) {
    throw new Error('useStudents must be used within a StudentsProvider');
  }
  return context;
}
