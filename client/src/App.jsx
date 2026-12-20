import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import StudentProfilePage from './pages/student/StudentProfilePage';
import JobsPage from './pages/student/JobsPage';
import JobDetailsPage from './pages/student/JobDetailsPage';
import AppliedJobsPage from './pages/student/AppliedJobsPage';
import CompanyDashboardPage from './pages/company/CompanyDashboardPage';
import CompanyProfilePage from './pages/company/CompanyProfilePage';
import AddJobPage from './pages/company/AddJobPage';
import ManageJobsPage from './pages/company/ManageJobsPage';
import ViewApplicantsPage from './pages/company/ViewApplicantsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ManageStudentsPage from './pages/admin/ManageStudentsPage';
import ManageCompaniesPage from './pages/admin/ManageCompaniesPage';
import ManageJobsPageAdmin from './pages/admin/ManageJobsPage';
import ViewApplicationsPage from './pages/admin/ViewApplicationsPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailsPage />} />

          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route path="/student/dashboard" element={<StudentDashboardPage />} />
            <Route path="/student/profile" element={<StudentProfilePage />} />
            <Route path="/student/applied-jobs" element={<AppliedJobsPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['company']} />}>
            <Route path="/company/dashboard" element={<CompanyDashboardPage />} />
            <Route path="/company/profile" element={<CompanyProfilePage />} />
            <Route path="/company/add-job" element={<AddJobPage />} />
            <Route path="/company/manage-jobs" element={<ManageJobsPage />} />
            <Route path="/company/jobs/:jobId/applicants" element={<ViewApplicantsPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/manage-students" element={<ManageStudentsPage />} />
            <Route path="/admin/manage-companies" element={<ManageCompaniesPage />} />
            <Route path="/admin/manage-jobs" element={<ManageJobsPageAdmin />} />
            <Route path="/admin/view-applications" element={<ViewApplicationsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
