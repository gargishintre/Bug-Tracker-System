// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { RoleProvider } from './context/RoleContext.jsx';
import NavBar from './components/NavBar.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import DevLanding from './pages/DevLanding.jsx';
import TesterLanding from './pages/TesterLanding.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

export default function App() {
  return (
    <AuthProvider>
      <RoleProvider>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/dev-landing" element={
              <ProtectedRoute allow={['developer','admin']}><DevLanding /></ProtectedRoute>
            }/>
            <Route path="/tester-landing" element={
              <ProtectedRoute allow={['tester','admin']}><TesterLanding /></ProtectedRoute>
            }/>
            <Route path="/profile" element={
              <ProtectedRoute allow={['developer','tester','admin']}><ProfilePage /></ProtectedRoute>
            }/>
          </Routes>
        </BrowserRouter>
      </RoleProvider>
    </AuthProvider>
  );
}