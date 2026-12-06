import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sprout, 
  ScanLine, 
  TrendingUp, 
  Stethoscope, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';

export default function LandingPage() {
  const { quickLoginAs } = useAuth();
  const { t, dir } = useLanguage();
  const navigate = useNavigate();

  const handleRoleClick = (role) => {
    navigate(`/register?role=${role}`);
  };

  const handleQuickDemo = async (role) => {
    const res = await quickLoginAs(role);
    if (res.success) {
      if (role === 'farmer') navigate('/farmer/dashboard');
      else if (role === 'customer') navigate('/customer/dashboard');
      else if (role === 'expert') navigate('/expert/dashboard');
    }
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading and Value Prop */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{t('landing.badge')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                {t('landing.heroTitle')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-800">
                  {t('landing.heroHighlight')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {t('landing.heroDescription')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 rtl:sm:space-x-reverse pt-2">
                <a
                  href="#roles"
                  className="inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-bold rounded-xl shadow-lg shadow-emerald-700/25 transition-all hover:scale-[1.02]"
                >
                  <span>{t('landing.selectYourRole')}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>

                <button
                  type="button"
                  onClick={() => handleQuickDemo('farmer')}
                  className="inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3.5 bg-white hover:bg-slate-50 text-emerald-800 border-2 border-emerald-200 font-bold rounded-xl shadow-sm transition-all"
                >
                  <ScanLine className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('landing.tryFarmerDemo')}</span>
                </button>
              </div>

              {/* Value metrics strip */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-900">{t('landing.metricsPathologies')}</div>
                  <div className="text-xs text-slate-500 font-medium">{t('landing.metricsPathologiesSub')}</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-900">{t('landing.metricsMandis')}</div>
                  <div className="text-xs text-slate-500 font-medium">{t('landing.metricsMandisSub')}</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-900">{t('landing.metricsSkuast')}</div>
                  <div className="text-xs text-slate-500 font-medium">{t('landing.metricsSkuastSub')}</div>
                </div>
              </div>

            </div>

            {/* Right Column: Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Visual Glassmorphism Box */}
                <div className="rounded-3xl bg-gradient-to-b from-white to-emerald-50/50 p-6 shadow-2xl border border-emerald-100/80 relative">
                  
                  {/* Decorative badge */}
                  <div className="flex items-center justify-between pb-4 border-b border-emerald-100">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider bg-emerald-100/70 px-2 py-0.5 rounded-full">
                      {t('common.verified')}
                    </span>
                  </div>

                  {/* Leaf Mock preview */}
                  <div className="my-5 rounded-2xl overflow-hidden relative shadow-md bg-slate-900 group">
                    <img
                      src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=700&q=80"
                      alt="Apple orchard foliage"
                      className="w-full h-52 object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                      <div className="text-white">
                        <p className="text-xs font-semibold text-emerald-300">{t('farmer.detectDiseaseAction')}</p>
                        <p className="text-sm font-bold">Kashmiri Red Delicious Sample</p>
                      </div>
                    </div>
                  </div>

                  {/* Prediction Pill */}
                  <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                        <span className="text-xs font-bold text-slate-800">{t('diagnosis.diseases.Apple Scab.localName')}</span>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">94.2% {t('common.confidence')}</span>
                    </div>

                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full w-[94%]"></div>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-tight">
                      Venturia inaequalis. {t('farmer.scabRiskHighNotice')}
                    </p>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Role Selection Cards Section */}
      <section id="roles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-widest">{t('landing.rolesTitle')}</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900">{t('landing.rolesSubtitle')}</h3>
          <p className="text-slate-600 text-sm sm:text-base">
            {t('landing.heroDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Farmer */}
          <div className="relative rounded-3xl bg-white border-2 border-emerald-500/80 p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 flex flex-col justify-between">
            
            <div className={`absolute -top-3.5 ${dir === 'rtl' ? 'left-6' : 'right-6'} bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md`}>
              {t('navigation.activePill')} ★
            </div>

            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-inner">
                <ScanLine className="w-7 h-7" />
              </div>
              
              <h4 className="text-2xl font-bold text-slate-900">{t('landing.farmerRoleTitle')}</h4>
              
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('landing.farmerRoleDesc')}
              </p>

              <ul className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('farmer.detectDiseaseAction')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('landing.feature3Desc')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t('farmer.scanHistoryAction')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 space-y-2">
              <button
                type="button"
                onClick={() => handleRoleClick('farmer')}
                className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>{t('landing.farmerRoleAction')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('farmer')}
                className="w-full py-2 text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
              >
                {t('navigation.farmerRole')} →
              </button>
            </div>
          </div>

          {/* Card 2: Customer / Trader */}
          <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col justify-between">
            
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shadow-inner">
                <TrendingUp className="w-7 h-7" />
              </div>
              
              <h4 className="text-2xl font-bold text-slate-900">{t('landing.customerRoleTitle')}</h4>
              
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('landing.customerRoleDesc')}
              </p>

              <ul className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{t('customer.rateQuintal', { price: '9,200' })}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{t('customer.priceTrendChartTitle')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{t('customer.gradeA')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 space-y-2">
              <button
                type="button"
                onClick={() => handleRoleClick('customer')}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>{t('landing.customerRoleAction')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('customer')}
                className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
              >
                {t('navigation.customerRole')} →
              </button>
            </div>
          </div>

          {/* Card 3: Agricultural Expert */}
          <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col justify-between">
            
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shadow-inner">
                <Stethoscope className="w-7 h-7" />
              </div>
              
              <h4 className="text-2xl font-bold text-slate-900">{t('landing.expertRoleTitle')}</h4>
              
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('landing.expertRoleDesc')}
              </p>

              <ul className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{t('expert.incomingQueueTitle')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{t('common.verified')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{t('expert.recommendationsLabel')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 space-y-2">
              <button
                type="button"
                onClick={() => handleRoleClick('expert')}
                className="w-full py-3 px-4 bg-blue-800 hover:bg-blue-900 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>{t('landing.expertRoleAction')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('expert')}
                className="w-full py-2 text-xs font-semibold text-blue-800 hover:text-blue-950 transition-colors"
              >
                {t('navigation.expertRole')} →
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white rounded-3xl border border-slate-200/80 shadow-sm scroll-mt-24">
        
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-widest">{t('landing.howItWorksTitle')}</h2>
          <h3 className="text-3xl font-extrabold text-slate-900">{t('landing.howItWorksSubtitle')}</h3>
          <p className="text-slate-600 text-sm">
            {t('landing.whyChooseSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-earth-50 border border-emerald-100/60 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white font-extrabold flex items-center justify-center text-base">
              1
            </div>
            <h4 className="text-lg font-bold text-slate-900">{t('landing.step1Title')}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('landing.step1Desc')}
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-2xl bg-earth-50 border border-emerald-100/60 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white font-extrabold flex items-center justify-center text-base">
              2
            </div>
            <h4 className="text-lg font-bold text-slate-900">{t('landing.step2Title')}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('landing.step2Desc')}
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-earth-50 border border-emerald-100/60 space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white font-extrabold flex items-center justify-center text-base">
              3
            </div>
            <h4 className="text-lg font-bold text-slate-900">{t('landing.step3Title')}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('landing.step3Desc')}
            </p>
          </div>

        </div>

      </section>

      {/* Regional Kashmir Mission Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-forest-800 to-emerald-900 text-white p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              <Sprout className="w-4 h-4 shrink-0" />
              <span>{t('landing.badge')}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">{t('landing.ctaTitle')}</h3>
            <p className="text-sm text-emerald-100/80 leading-relaxed">
              {t('landing.ctaSubtitle')}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/register"
              className="px-6 py-3.5 bg-white text-emerald-950 font-bold rounded-xl shadow-lg hover:bg-emerald-50 transition-all hover:scale-105 inline-block text-center text-sm"
            >
              {t('landing.ctaButton')}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
