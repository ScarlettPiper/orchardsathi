import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sprout, 
  ScanLine, 
  TrendingUp, 
  Stethoscope, 
  LogOut, 
  Menu, 
  X, 
  History,
  LayoutDashboard,
  Sparkles,
  Languages,
  Check
} from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
  { code: 'ur', label: 'اردو (Urdu)', flag: '🇵🇰' },
  { code: 'ks', label: 'کٲشُر (Kashmiri)', flag: '🍎' },
];

export default function Navbar() {
  const { user, role, isAuthenticated, logout, quickLoginAs } = useAuth();
  const { lang, setLang, t, dir } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleQuickSwitch = async (targetRole) => {
    setDemoMenuOpen(false);
    setMobileMenuOpen(false);
    const res = await quickLoginAs(targetRole);
    if (res.success) {
      if (targetRole === 'farmer') navigate('/farmer/dashboard');
      else if (targetRole === 'customer') navigate('/customer/dashboard');
      else if (targetRole === 'expert') navigate('/expert/dashboard');
    }
  };

  const isActive = (path) => location.pathname === path;

  const currentLangOption = LANGUAGE_OPTIONS.find(o => o.code === lang) || LANGUAGE_OPTIONS[0];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform shrink-0">
              <Sprout className="w-6 h-6 text-emerald-100" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <span className="font-bold text-lg text-emerald-950 tracking-tight">{t('common.appName')}</span>
                <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">AI</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium hidden sm:block">{t('common.subTagline')}</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 rtl:space-x-reverse">
            {!isAuthenticated ? (
              <>
                <Link 
                  to="/" 
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/') ? 'text-emerald-700 bg-emerald-50 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                >
                  {t('navigation.overview')}
                </Link>
                <a 
                  href="#how-it-works" 
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-slate-50 transition-colors"
                >
                  {t('navigation.howItWorks')}
                </a>
                <a 
                  href="#roles" 
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-slate-50 transition-colors"
                >
                  {t('navigation.userRoles')}
                </a>
              </>
            ) : (
              <>
                {/* Farmer Links */}
                {role === 'farmer' && (
                  <>
                    <Link
                      to="/farmer/dashboard"
                      className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/farmer/dashboard') ? 'text-emerald-800 bg-emerald-100/70 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                    >
                      <LayoutDashboard className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t('navigation.dashboard')}</span>
                    </Link>
                    <Link
                      to="/farmer/detect"
                      className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/farmer/detect') ? 'text-emerald-800 bg-emerald-100/70 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                    >
                      <ScanLine className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t('navigation.detectDisease')}</span>
                    </Link>
                    <Link
                      to="/farmer/history"
                      className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/farmer/history') ? 'text-emerald-800 bg-emerald-100/70 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                    >
                      <History className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t('navigation.scanHistory')}</span>
                    </Link>
                  </>
                )}

                {/* Customer Links */}
                {role === 'customer' && (
                  <>
                    <Link
                      to="/customer/dashboard"
                      className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/customer/dashboard') ? 'text-emerald-800 bg-emerald-100/70 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                    >
                      <LayoutDashboard className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t('navigation.marketDashboard')}</span>
                    </Link>
                    <Link
                      to="/customer/prices"
                      className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/customer/prices') ? 'text-emerald-800 bg-emerald-100/70 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                    >
                      <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t('navigation.mandiRates')}</span>
                    </Link>
                  </>
                )}

                {/* Expert Links */}
                {role === 'expert' && (
                  <>
                    <Link
                      to="/expert/dashboard"
                      className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/expert/dashboard') ? 'text-emerald-800 bg-emerald-100/70 font-semibold' : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'}`}
                    >
                      <LayoutDashboard className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t('navigation.expertDesk')}</span>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3 rtl:space-x-reverse">
            
            {/* Language Selector Dropdown (English / Hindi / Urdu / Kashmiri) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80 rounded-lg transition-colors shadow-xs"
                title={t('navigation.selectLanguage')}
              >
                <Languages className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="font-medium">{currentLangOption.flag} {currentLangOption.label}</span>
              </button>

              {langMenuOpen && (
                <div className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in slide-in-from-top-2`}>
                  <div className="px-3 py-1 border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t('navigation.selectLanguage')}
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => { setLang(opt.code); setLangMenuOpen(false); }}
                      className={`w-full text-start px-3 py-2 text-xs hover:bg-emerald-50 flex items-center justify-between transition-colors ${lang === opt.code ? 'font-bold text-emerald-800 bg-emerald-50/70' : 'text-slate-700'}`}
                    >
                      <span className="flex items-center space-x-2 rtl:space-x-reverse">
                        <span>{opt.flag}</span>
                        <span>{opt.label}</span>
                      </span>
                      {lang === opt.code && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 font-bold" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Demo Switcher Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setDemoMenuOpen(!demoMenuOpen)}
                className="flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1.5 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-lg transition-colors"
                title={t('navigation.demoSwitcher')}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{t('navigation.demoSwitcher')}</span>
              </button>

              {demoMenuOpen && (
                <div className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2`}>
                  <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {t('navigation.quickSwitchRole')}
                  </div>
                  <button
                    onClick={() => handleQuickSwitch('farmer')}
                    className="w-full text-start px-3 py-2 text-xs hover:bg-emerald-50 text-slate-700 flex items-center justify-between"
                  >
                    <span className="font-medium text-emerald-900">{t('navigation.farmerRole')}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">{t('navigation.activePill')}</span>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('customer')}
                    className="w-full text-start px-3 py-2 text-xs hover:bg-emerald-50 text-slate-700 flex items-center justify-between"
                  >
                    <span className="font-medium text-slate-800">{t('navigation.customerRole')}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{t('navigation.mandiPill')}</span>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('expert')}
                    className="w-full text-start px-3 py-2 text-xs hover:bg-emerald-50 text-slate-700 flex items-center justify-between"
                  >
                    <span className="font-medium text-blue-900">{t('navigation.expertRole')}</span>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">{t('navigation.consultPill')}</span>
                  </button>
                </div>
              )}
            </div>

            {!isAuthenticated ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {t('navigation.login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 rounded-lg shadow-sm shadow-emerald-700/20 transition-all hover:scale-[1.02]"
                >
                  {t('navigation.register')}
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-3 rtl:space-x-reverse border-s border-slate-200 ps-3">
                <div className="text-end">
                  <div className="text-xs font-bold text-slate-800 truncate max-w-[140px]">{user?.name}</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 capitalize flex items-center justify-end space-x-1 rtl:space-x-reverse">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                    <span>{role}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title={t('navigation.logout')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2 rtl:space-x-reverse">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-emerald-700 hover:bg-slate-100 rounded-lg"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          
          {/* Mobile Language Selector Grid */}
          <div className="p-3 bg-emerald-50/70 border border-emerald-100 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-950">
              <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <Languages className="w-4 h-4 text-emerald-700" />
                <span>{t('navigation.selectLanguage')}</span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 uppercase">{currentLangOption.label}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => { setLang(opt.code); }}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-between border transition-all ${lang === opt.code ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
                >
                  <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
                    <span>{opt.flag}</span>
                    <span>{opt.label}</span>
                  </span>
                  {lang === opt.code && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {isAuthenticated && (
            <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-200">
              <div>
                <p className="text-sm font-bold text-slate-900">{user?.name}</p>
                <p className="text-xs text-emerald-700 font-semibold uppercase">{role} Account</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-white rounded-lg border border-rose-200 hover:bg-rose-50"
              >
                {t('navigation.logout')}
              </button>
            </div>
          )}

          <div className="space-y-1">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.overview')}
                </Link>
                <a
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.howItWorks')}
                </a>
                <a
                  href="#roles"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.userRoles')}
                </a>
              </>
            ) : null}

            {role === 'farmer' && (
              <>
                <Link
                  to="/farmer/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.dashboard')}
                </Link>
                <Link
                  to="/farmer/detect"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.detectDisease')}
                </Link>
                <Link
                  to="/farmer/history"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.scanHistory')}
                </Link>
              </>
            )}

            {role === 'customer' && (
              <>
                <Link
                  to="/customer/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.marketDashboard')}
                </Link>
                <Link
                  to="/customer/prices"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {t('navigation.mandiRates')}
                </Link>
              </>
            )}

            {role === 'expert' && (
              <Link
                to="/expert/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
              >
                {t('navigation.expertDesk')}
              </Link>
            )}

            {!isAuthenticated && (
              <div className="pt-2 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 rounded-lg"
                >
                  {t('navigation.login')}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 text-sm font-semibold text-white bg-emerald-700 rounded-lg"
                >
                  {t('navigation.register')}
                </Link>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500 uppercase px-3 mb-1">{t('navigation.quickSwitchRole')}</p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleQuickSwitch('farmer')}
                  className="py-1.5 px-2 text-xs bg-slate-100 rounded-lg font-medium text-slate-800"
                >
                  Farmer
                </button>
                <button
                  onClick={() => handleQuickSwitch('customer')}
                  className="py-1.5 px-2 text-xs bg-slate-100 rounded-lg font-medium text-slate-800"
                >
                  Customer
                </button>
                <button
                  onClick={() => handleQuickSwitch('expert')}
                  className="py-1.5 px-2 text-xs bg-slate-100 rounded-lg font-medium text-slate-800"
                >
                  Expert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
