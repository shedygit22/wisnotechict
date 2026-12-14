"use client";

import * as React from "react";
import { getStudentByMatric, type Student } from "@/lib/portal-data";

const STORAGE_KEY = "unilag.portal.student";

interface AuthContextValue {
  student: Student | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (matricNumber: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateStudent: (patch: Partial<Student>) => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

const VALID_PASSWORD = "unilag2026";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [student, setStudent] = React.useState<Student | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Student;
        if (parsed?.matricNumber) setStudent(parsed);
      }
    } catch {
      // ignore malformed storage
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persist = React.useCallback((next: Student | null) => {
    try {
      if (next) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const login = React.useCallback(
    (matricNumber: string, password: string) => {
      const matric = matricNumber.trim();
      if (matric.length < 6 || !/^\d{6,}$/.test(matric)) {
        return { ok: false, error: "Enter a valid matriculation number (at least 6 digits)." };
      }
      if (password.length < 4) {
        return { ok: false, error: "Incorrect password. Use “unilag2026” for the demo." };
      }
      if (password !== VALID_PASSWORD) {
        return { ok: false, error: "Incorrect password. Use “unilag2026” for the demo." };
      }
      const next = getStudentByMatric(matric);
      setStudent(next);
      persist(next);
      return { ok: true };
    },
    [persist],
  );

  const logout = React.useCallback(() => {
    setStudent(null);
    persist(null);
  }, [persist]);

  const updateStudent = React.useCallback(
    (patch: Partial<Student>) => {
      setStudent((prev) => {
        if (!prev) return prev;
        const next = { ...prev, ...patch };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const value = React.useMemo<AuthContextValue>(
    () => ({
      student,
      isAuthenticated: Boolean(student),
      isLoading,
      login,
      logout,
      updateStudent,
    }),
    [student, isLoading, login, logout, updateStudent],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

export { VALID_PASSWORD };