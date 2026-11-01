import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Sprout, LogIn, AlertCircle, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const { login, quickLoginAs } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectAfterAuth = (userRole) => {
    const from = location.state?.from?.pathname;
    if (from) {
      navigate(from, { replace: true });
    } else {
      if (userRole === 'farmer') navigate('/farmer/dashboard');
      else if (userRole === 'customer') navigate('/customer/dashboard');
      else if (userRole === 'expert') navigate('/expert/dashboard');
      else navigate('/');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg(t('authentication.errorRequired'));
      return;
    }

    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);

    if (res.success) {
      redirectAfterAuth(res.user.role);
    } else {
      setErrorMsg(res.message || t('authentication.errorFailed'));
    }
  };

  const handleDemoFill = async (role) => {
    setErrorMsg('');
    setSubmitting(true);
    const res = await quickLoginAs(role);
    setSubmitting(false);

    if (res.success) {
      redirectAfterAuth(role);
    } else {
      setErrorMsg(res.message || t('authentication.errorFailed'));
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-emerald-100 p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t('authentication.loginTitle')}</h2>
          <p className="text-xs text-slate-500">{t('authentication.loginSubtitle')}</p>
        </div>

        {/* Demo Fast-Login Pills */}
        <div className="p-3 bg-earth-50 rounded-2xl border border-emerald-100/80 space-y-2">
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{t('authentication.quickDemoTitle')}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => handleDemoFill('farmer')}
              disabled={submitting}
              className="py-1.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors text-center"
            >
              {t('authentication.demoFarmer')}
            </button>
            <button
              type="button"
              onClick={() => handleDemoFill('customer')}
              disabled={submitting}
              className="py-1.5 px-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors text-center"
            >
              {t('authentication.demoCustomer')}
            </button>
            <button
              type="button"
              onClick={() => handleDemoFill('expert')}
              disabled={submitting}
              className="py-1.5 px-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors text-center"
            >
              {t('authentication.demoExpert')}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2 rtl:space-x-reverse animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{errorMsg}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              {t('authentication.emailLabel')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('authentication.emailPlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              {t('authentication.passwordLabel')}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('authentication.passwordPlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse disabled:opacity-60"
          >
            {submitting ? (
              <span className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>{t('authentication.loggingIn')}</span>
              </span>
            ) : (
              <>
                <span>{t('authentication.loginButton')}</span>
                <LogIn className="w-4 h-4 rtl:rotate-180" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
          <span>{t('authentication.noAccount')} </span>
          <Link to="/register" className="font-bold text-emerald-700 hover:underline">
            {t('authentication.registerHere')}
          </Link>
        </div>

      </div>
    </div>
  );
}
