import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/public/HomePage';
import CoursesPage from './pages/public/CoursesPage';
import CoinshopPage from './pages/public/CoinshopPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import AdminCoursesPage from './pages/admin/AdminCoursesPage';
import AdminGroupsPage from './pages/admin/AdminGroupsPage';
import AdminStudentsPage from './pages/admin/AdminStudentsPage';
import AdminPaymentsPage from './pages/admin/AdminPaymentsPage';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-200">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function AdminLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-200">
      <Sidebar />
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppDataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/kurslar" element={<CoursesPage />} />
                <Route path="/coinshop" element={<CoinshopPage />} />
                <Route path="/biz-haqimizda" element={<AboutPage />} />
                <Route path="/boglanish" element={<ContactPage />} />
              </Route>

              {/* Auth Route */}
              <Route path="/login" element={<LoginPage />} />

              {/* Protected Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardPage />} />
                <Route path="kurslar" element={<AdminCoursesPage />} />
                <Route path="guruhlar" element={<AdminGroupsPage />} />
                <Route path="oquvchilar" element={<AdminStudentsPage />} />
                <Route path="tolovlar" element={<AdminPaymentsPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AppDataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}