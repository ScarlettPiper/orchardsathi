import React from 'react';
import { Sprout, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-400 text-sm mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <Sprout className="w-5 h-5 text-emerald-100" />
              </div>
              <span className="font-bold text-lg text-white">{t('common.appName')}</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              {t('footer.brandStatement')}
            </p>
            <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0"></span>
              <span>{t('footer.prototypeBadge')}</span>
            </div>
          </div>

          {/* Role Navigation */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              {t('footer.roleNavTitle')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/farmer/dashboard" className="hover:text-emerald-400 transition-colors">
                  {t('footer.farmerPortalLink')}
                </Link>
              </li>
              <li>
                <Link to="/farmer/detect" className="hover:text-emerald-400 transition-colors">
                  {t('footer.diseaseDetectionLink')}
                </Link>
              </li>
              <li>
                <Link to="/customer/dashboard" className="hover:text-emerald-400 transition-colors">
                  {t('footer.customerDashboardLink')}
                </Link>
              </li>
              <li>
                <Link to="/expert/dashboard" className="hover:text-emerald-400 transition-colors">
                  {t('footer.expertDeskLink')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kashmir Regional Context */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              {t('footer.citationsTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>{t('footer.citation1')}</li>
              <li>{t('footer.citation2')}</li>
              <li>{t('footer.citation3')}</li>
              <li>{t('footer.citation4')}</li>
            </ul>
          </div>

        </div>

        {/* Academic & Medical Disclaimer Box */}
        <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60 mb-8 flex items-start space-x-3 rtl:space-x-reverse text-xs text-slate-300">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-amber-300 font-semibold">{t('footer.safetyTitle')} </strong>
            {t('footer.safetyNotice')}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>{t('footer.copyright')}</p>
          <p className="mt-2 sm:mt-0 flex items-center space-x-1 rtl:space-x-reverse">
            <span>{t('footer.taglineLabel')}</span>
            <span className="text-slate-300 font-medium italic">{t('footer.taglineText')}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
