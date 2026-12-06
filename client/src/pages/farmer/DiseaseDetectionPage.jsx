import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import api from '../../services/api';
import { 
  UploadCloud, 
  Image as ImageIcon, 
  X, 
  ScanLine, 
  AlertCircle, 
  Sparkles, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

const SAMPLE_LEAF_PRESETS = [
  {
    name: 'Apple Scab Sample',
    diseaseKey: 'Apple Scab',
    filename: 'apple_scab_lesion.jpg',
    url: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=600&q=80',
    description: 'Olive-green velvety dark lesion on leaf blade.'
  },
  {
    name: 'Black Rot (Frog-Eye)',
    diseaseKey: 'Black Rot',
    filename: 'apple_black_rot_sample.jpg',
    url: 'https://images.unsplash.com/photo-1579613832125-5d34a13ffe0a?auto=format&fit=crop&w=600&q=80',
    description: 'Circular tan spots with purple margin halo.'
  },
  {
    name: 'Cedar Apple Rust',
    diseaseKey: 'Cedar Apple Rust',
    filename: 'apple_cedar_rust_sample.jpg',
    url: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=600&q=80',
    description: 'Bright yellow-orange spot with raised spore tube.'
  },
  {
    name: 'Healthy Foliage',
    diseaseKey: 'Healthy Leaf',
    filename: 'apple_healthy_leaf.jpg',
    url: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=600&q=80',
    description: 'Uniform vibrant green chlorophyll without blemishes.'
  }
];

export default function DiseaseDetectionPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [farmerNotes, setFarmerNotes] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);

  const analysisSteps = [
    t('diseaseDetection.analyzingStep1'),
    t('diseaseDetection.analyzingStep2'),
    t('diseaseDetection.analyzingStep3')
  ];

  // Validate and set file
  const handleFile = (file) => {
    setErrorMsg('');
    if (!file) return;

    // Check format
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Invalid file format. Please upload a JPG, JPEG, or PNG image.');
      return;
    }

    // Check size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File is too large. Image size must be under 10MB.');
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSelectPreset = async (preset) => {
    setErrorMsg('');
    try {
      const response = await fetch(preset.url);
      const blob = await response.blob();
      const file = new File([blob], preset.filename, { type: 'image/jpeg' });
      setSelectedFile(file);
      setPreviewUrl(preset.url);
    } catch (err) {
      console.warn('Preset load failed:', err);
      const dummyBlob = new Blob(['sample-leaf'], { type: 'image/jpeg' });
      const file = new File([dummyBlob], preset.filename, { type: 'image/jpeg' });
      setSelectedFile(file);
      setPreviewUrl(preset.url);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setErrorMsg(t('diseaseDetection.errorNoFile'));
      return;
    }

    setErrorMsg('');
    setAnalyzing(true);
    setAnalysisStep(0);

    const interval = setInterval(() => {
      setAnalysisStep((prev) => (prev < analysisSteps.length - 1 ? prev + 1 : prev));
    }, 700);

    try {
      const formData = new FormData();
      formData.append('leafImage', selectedFile);
      if (farmerNotes) {
        formData.append('notes', farmerNotes);
      }

      const res = await api.post('/scans/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      clearInterval(interval);
      setAnalyzing(false);

      if (res.data.success && res.data.scan) {
        navigate(`/farmer/scan/${res.data.scan._id}`, {
          state: {
            scan: res.data.scan,
            notice: res.data.notice,
            microserviceConnected: res.data.microserviceConnected,
          },
        });
      } else {
        setErrorMsg(res.data.message || 'Analysis could not be completed.');
      }
    } catch (err) {
      clearInterval(interval);
      setAnalyzing(false);
      console.error('Scan Error:', err);
      setErrorMsg(
        err.response?.data?.message ||
          'Analysis failed. Ensure the OrchardSathi AI backend server is active at http://localhost:5000.'
      );
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title Header */}
      <div className="space-y-2 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100/70 px-3 py-1 rounded-full">
          <ScanLine className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t('diseaseDetection.pageTitle')}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {t('diseaseDetection.pageTitle')}
        </h1>
        <p className="text-sm text-slate-600">
          {t('diseaseDetection.pageSubtitle')}
        </p>
      </div>

      {/* Preset Quick-Picker */}
      <div className="p-4 rounded-2xl bg-earth-50 border border-emerald-100 space-y-2">
        <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-bold text-slate-700 uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{t('diseaseDetection.presetsTitle')}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SAMPLE_LEAF_PRESETS.map((preset, idx) => {
            const localizedPresetTitle = t(`diagnosis.diseases.${preset.diseaseKey}.name`);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                disabled={analyzing}
                className="p-2.5 bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-300 rounded-xl text-start transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform shrink-0"></span>
                  <span className="text-xs font-bold text-slate-800">{localizedPresetTitle}</span>
                </div>
                <p className="text-[10px] text-slate-500 line-clamp-1">{preset.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2.5 rtl:space-x-reverse animate-in fade-in">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">{errorMsg}</p>
        </div>
      )}

      {/* Main Upload / Preview Area */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-8 space-y-6">
        
        {!previewUrl ? (
          /* Drag and Drop Box */
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
              dragActive
                ? 'border-emerald-600 bg-emerald-50/70 scale-[1.01]'
                : 'border-slate-300 hover:border-emerald-500 hover:bg-slate-50/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={(e) => handleFile(e.target.files[0])}
              className="hidden"
            />

            <div className="space-y-4 max-w-sm mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-inner">
                <UploadCloud className="w-8 h-8" />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800">
                  {t('diseaseDetection.dragDropText')} {t('diseaseDetection.browseFilesBtn')}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {t('diseaseDetection.supportedFormatsNotice')}
                </p>
              </div>

              <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-semibold text-slate-600">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{t('diseaseDetection.uploadBoxTitle')}</span>
              </div>
            </div>
          </div>
        ) : (
          /* Preview and Confirmation Box */
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 max-w-xl mx-auto border border-slate-200 shadow-inner group">
              <img
                src={previewUrl}
                alt="Leaf Preview"
                className="w-full max-h-[380px] object-contain mx-auto"
              />

              {/* Animated Scanning Beam during inference */}
              {analyzing && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-full h-1.5 bg-emerald-400 shadow-[0_0_15px_#34d399] absolute animate-scan-beam"></div>
                  <div className="absolute inset-0 bg-emerald-500/10 backdrop-brightness-110"></div>
                </div>
              )}

              {/* Remove button */}
              {!analyzing && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-3 right-3 rtl:right-auto rtl:left-3 p-2 bg-slate-900/80 hover:bg-rose-600 text-white rounded-xl shadow-lg transition-colors"
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Image metadata overlay */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4 text-white flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold truncate max-w-[250px]">{selectedFile?.name || 'apple_leaf_sample.jpg'}</p>
                  <p className="text-[11px] text-slate-300">
                    {selectedFile?.size ? `${(selectedFile.size / 1024).toFixed(1)} KB` : 'Preset Sample'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={analyzing}
                  className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-semibold backdrop-blur-sm transition-colors"
                >
                  {t('common.actions')}
                </button>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={(e) => handleFile(e.target.files[0])}
              className="hidden"
            />

            {/* Optional Farmer Symptoms Note */}
            <div className="max-w-xl mx-auto space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {t('diseaseDetection.farmerNotesLabel')}
              </label>
              <textarea
                value={farmerNotes}
                onChange={(e) => setFarmerNotes(e.target.value)}
                placeholder={t('diseaseDetection.farmerNotesPlaceholder')}
                rows="2"
                disabled={analyzing}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              ></textarea>
            </div>

            {/* Analysis Progress status */}
            {analyzing && (
              <div className="max-w-xl mx-auto p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 animate-in fade-in">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                  <span className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping"></span>
                    <span>{t('diseaseDetection.analyzingBtn')}</span>
                  </span>
                  <span>{analysisStep + 1} / {analysisSteps.length}</span>
                </div>
                <div className="w-full bg-emerald-200/60 rounded-full h-2">
                  <div
                    className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${((analysisStep + 1) / analysisSteps.length) * 100}%` }}
                  ></div>
                </div>
                <p className="text-[11px] text-emerald-800 font-medium">
                  {analysisSteps[analysisStep]}
                </p>
              </div>
            )}

            {/* Action Button */}
            <div className="max-w-xl mx-auto flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={analyzing}
                className="flex-1 py-3.5 px-6 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-extrabold rounded-xl text-sm shadow-lg shadow-emerald-700/25 transition-all flex items-center justify-center space-x-2 rtl:space-x-reverse disabled:opacity-50"
              >
                {analyzing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>{t('diseaseDetection.analyzingBtn')}</span>
                  </>
                ) : (
                  <>
                    <ScanLine className="w-5 h-5" />
                    <span>{t('diseaseDetection.startAnalysisBtn')}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Safety Notice Card */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start space-x-3 rtl:space-x-reverse text-xs text-slate-600">
        <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {t('diagnosis.disclaimerText')}
        </p>
      </div>

    </div>
  );
}
