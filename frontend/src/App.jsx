import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

// Layouts (loaded eagerly for shell stability)
import PublicLayout from './components/layout/PublicLayout';
import VoterLayout from './components/layout/VoterLayout';
import AdminLayout from './components/layout/AdminLayout';

// Route Protectors
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';

// Route-level Code Splitting (Lazy Loaded Pages)
const Home = lazy(() => import('./pages/public/Home'));
const Elections = lazy(() => import('./pages/public/Elections'));
const ElectionDetails = lazy(() => import('./pages/public/ElectionDetails'));
const Candidates = lazy(() => import('./pages/public/Candidates'));
const CandidateDetails = lazy(() => import('./pages/public/CandidateDetails'));
const Parties = lazy(() => import('./pages/public/Parties'));
const PartyDetails = lazy(() => import('./pages/public/PartyDetails'));
const Results = lazy(() => import('./pages/public/Results'));
const ResultDetails = lazy(() => import('./pages/public/ResultDetails'));
const About = lazy(() => import('./pages/public/About'));

// Auth Pages
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));

// Voter Pages
const VoterDashboard = lazy(() => import('./pages/voter/VoterDashboard'));
const VotingPage = lazy(() => import('./pages/voter/VotingPage'));
const VoteReview = lazy(() => import('./pages/voter/VoteReview'));
const VoteSuccess = lazy(() => import('./pages/voter/VoteSuccess'));
const MyVotes = lazy(() => import('./pages/voter/MyVotes'));
const Profile = lazy(() => import('./pages/voter/Profile'));

// Admin Pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminElections = lazy(() => import('./pages/admin/AdminElections'));
const AdminStates = lazy(() => import('./pages/admin/AdminStates'));
const AdminConstituencies = lazy(() => import('./pages/admin/AdminConstituencies'));
const AdminPositions = lazy(() => import('./pages/admin/AdminPositions'));
const AdminParties = lazy(() => import('./pages/admin/AdminParties'));
const AdminCandidates = lazy(() => import('./pages/admin/AdminCandidates'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminResults = lazy(() => import('./pages/admin/AdminResults'));

// Accessible Loading Fallback
const PageLoadingFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-9 h-9 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
      <span className="text-xs text-gray-500 font-medium">Securing vote portal...</span>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              {/* Public Layout Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/elections" element={<Elections />} />
                <Route path="/elections/:id" element={<ElectionDetails />} />
                <Route path="/candidates" element={<Candidates />} />
                <Route path="/candidates/:id" element={<CandidateDetails />} />
                <Route path="/parties" element={<Parties />} />
                <Route path="/parties/:id" element={<PartyDetails />} />
                <Route path="/results" element={<Results />} />
                <Route path="/results/:electionId" element={<ResultDetails />} />
                <Route path="/about" element={<About />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
              </Route>

              {/* Voter Protected Layout Routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <VoterLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<VoterDashboard />} />
                <Route path="/vote/:electionId" element={<VotingPage />} />
                <Route path="/vote-review" element={<VoteReview />} />
                <Route path="/vote-success" element={<VoteSuccess />} />
                <Route path="/my-votes" element={<MyVotes />} />
                <Route path="/profile" element={<Profile />} />
              </Route>

              {/* Admin Protected Layout Routes */}
              <Route
                element={
                  <AdminRoute>
                    <AdminLayout />
                  </AdminRoute>
                }
              >
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/elections" element={<AdminElections />} />
                <Route path="/admin/states" element={<AdminStates />} />
                <Route path="/admin/constituencies" element={<AdminConstituencies />} />
                <Route path="/admin/positions" element={<AdminPositions />} />
                <Route path="/admin/parties" element={<AdminParties />} />
                <Route path="/admin/candidates" element={<AdminCandidates />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/results" element={<AdminResults />} />
              </Route>

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
