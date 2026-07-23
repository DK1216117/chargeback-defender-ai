import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import './styles/global.css';

// Layout
import { AppLayout } from './components/layout/AppLayout';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';

// Landing Page
import { LandingPage } from './pages/landing/LandingPage';

// Dashboard / App Pages
import { Dashboard } from './pages/dashboard/Dashboard';
import { ChargebacksList } from './pages/chargebacks/ChargebacksList';
import { CaseDetails } from './pages/chargebacks/CaseDetails';
import { AIEvidenceWorkspace } from './pages/evidence/AIEvidenceWorkspace';
import { PdfPreview } from './pages/evidence/PdfPreview';
import { OrdersList } from './pages/orders/OrdersList';
import { CustomersList } from './pages/customers/CustomersList';
import { Analytics } from './pages/analytics/Analytics';
import { Integrations } from './pages/integrations/Integrations';
import { Notifications } from './pages/notifications/Notifications';
import { Billing } from './pages/billing/Billing';
import { Settings } from './pages/settings/Settings';
import { HelpCenter } from './pages/help/HelpCenter';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Failed to find root element container.');
}

const root = createRoot(container);

root.render(
  <React.StrictMode>
    <AppProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing & Authentication */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Authenticated Dashboard Frame Layout */}
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/chargebacks" element={<ChargebacksList />} />
              <Route path="/chargebacks/:id" element={<CaseDetails />} />
              <Route path="/evidence" element={<AIEvidenceWorkspace />} />
              <Route path="/evidence/:id" element={<AIEvidenceWorkspace />} />
              <Route path="/evidence/:id/preview" element={<PdfPreview />} />
              <Route path="/orders" element={<OrdersList />} />
              <Route path="/customers" element={<CustomersList />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/integrations" element={<Integrations />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<HelpCenter />} />
            </Route>

            {/* Wildcard Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AppProvider>
  </React.StrictMode>
);
