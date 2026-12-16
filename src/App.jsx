import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import BecomeTutorPage from './pages/BecomeTutorPage.jsx'
import PricingPage from './pages/PricingPage.jsx'
// Temporary: login/signup paused — waitlist only for launch
// import LoginPage from './pages/LoginPage.jsx'
// import SignupPage from './pages/SignupPage.jsx'
import WaitlistPage from './pages/WaitlistPage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/find-a-tutor" element={<HomePage />} />
          <Route path="/how-it-works" element={<HomePage />} />
          <Route path="/hsc-specialties" element={<HomePage />} />
          <Route path="/become-a-tutor" element={<BecomeTutorPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/waitlist" element={<WaitlistPage />} />
          {/* Temporary: redirect auth routes to waitlist until login/signup return */}
          {/* <Route path="/login" element={<LoginPage />} /> */}
          {/* <Route path="/signup" element={<SignupPage />} /> */}
          <Route path="/login" element={<Navigate to="/waitlist" replace />} />
          <Route path="/signup" element={<Navigate to="/waitlist" replace />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="/terms-and-condition" element={<TermsPage />} />
          <Route path="/terms" element={<Navigate to="/terms-and-condition" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
