import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, Link as LinkIcon, RotateCcw, Check, X, ZoomIn, Image as ImageIcon, Sparkles, Sliders } from 'lucide-react';
import { TEACHER_INFO } from '../data/initialData';

interface EditPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhoto: string;
  onSavePhoto: (newPhotoUrl: string, zoomLevel?: number) => void;
  onResetPhoto: () => void;
  defaultZoom?: number;
}

export const EditPhotoModal: React.FC<EditPhotoModalProps> = ({
  isOpen,
  onClose,
  currentPhoto,
  onSavePhoto,
  onResetPhoto,
  defaultZoom = 100,
}) => {
  const [photoSource, setPhotoSource] = useState<string>(currentPhoto);
  const [urlInput, setUrlInput] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(defaultZoom);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [activeTab, setActiveTab] = useState<'file' | 'url'>('file');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (.jpg, .png, .webp)');
      return;
    }

    // Check file size (limit 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Image file size should be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoSource(reader.result);
        setErrorMsg(null);
        setSuccessMsg('New photo loaded from file!');
        setTimeout(() => setSuccessMsg(null), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      setErrorMsg('Please enter a valid image URL');
      return;
    }

    // Quick URL validation
    try {
      new URL(urlInput);
      setPhotoSource(urlInput.trim());
      setErrorMsg(null);
      setSuccessMsg('Image URL loaded!');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch {
      setErrorMsg('Invalid URL format. Please enter a full http:// or https:// URL');
    }
  };

  const handleResetToOriginal = () => {
    onResetPhoto();
    setPhotoSource(TEACHER_INFO.portraitUrl);
    setZoomLevel(100);
    setFitMode('cover');
    setErrorMsg(null);
    setSuccessMsg('Reset to original photo of Teacher Abhishek');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleSave = () => {
    onSavePhoto(photoSource, zoomLevel);
    setSuccessMsg('Photo updated successfully!');
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Modal Header */}
          <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-tight">
                  Edit Teacher Abhishek's Photo
                </h3>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                  Upload a new photo, paste an image link, or adjust framing
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Feedback Notifications */}
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center space-x-2"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </motion.div>
            )}

            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold uppercase tracking-wider flex items-center space-x-2"
              >
                <X className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Photo Preview Panel */}
              <div className="md:col-span-5 space-y-3">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Live Preview
                </label>
                <div className="relative aspect-[3/4] rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-inner flex items-center justify-center group">
                  <img
                    src={photoSource}
                    alt="Preview of Abhishek Sir"
                    className={`w-full h-full transition-transform duration-300 ${
                      fitMode === 'cover' ? 'object-cover object-top' : 'object-contain'
                    }`}
                    style={{ transform: `scale(${zoomLevel / 100})` }}
                  />

                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-md bg-slate-900/90 text-[10px] font-bold text-blue-400 uppercase tracking-widest border border-slate-800">
                    {zoomLevel}% Zoom
                  </div>
                </div>

                {/* Reset Button */}
                <button
                  type="button"
                  onClick={handleResetToOriginal}
                  className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
                  <span>Restore Original Photo</span>
                </button>
              </div>

              {/* Controls Panel */}
              <div className="md:col-span-7 space-y-6">
                {/* Method Switcher */}
                <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveTab('file')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      activeTab === 'file'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload File</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('url')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      activeTab === 'url'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <LinkIcon className="w-3.5 h-3.5" />
                    <span>Image Link</span>
                  </button>
                </div>

                {/* File Upload Mode */}
                {activeTab === 'file' && (
                  <div className="space-y-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="p-6 rounded-2xl border-2 border-dashed border-slate-700 hover:border-blue-500 bg-slate-950/60 hover:bg-slate-950 transition-all text-center cursor-pointer space-y-2 group"
                    >
                      <div className="w-12 h-12 mx-auto rounded-xl bg-blue-600/10 group-hover:bg-blue-600/20 text-blue-400 flex items-center justify-center transition-all">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Click to select image file
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                        Supports PNG, JPG, JPEG, WEBP (Max 10MB)
                      </p>
                    </div>
                  </div>
                )}

                {/* URL Input Mode */}
                {activeTab === 'url' && (
                  <form onSubmit={handleApplyUrl} className="space-y-3">
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Paste Image Web URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="https://example.com/abhishek_photo.jpg"
                        className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-blue-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  </form>
                )}

                {/* Framing & Scaling Controls */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
                      <Sliders className="w-3.5 h-3.5 text-blue-400" />
                      <span>Framing & Zoom</span>
                    </span>
                    <span className="text-xs font-mono font-bold text-blue-400">{zoomLevel}%</span>
                  </div>

                  {/* Zoom Slider */}
                  <div className="space-y-1.5">
                    <input
                      type="range"
                      min="80"
                      max="180"
                      step="5"
                      value={zoomLevel}
                      onChange={(e) => setZoomLevel(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                      <span>80% (Zoom Out)</span>
                      <span>100% (Normal)</span>
                      <span>180% (Zoom In)</span>
                    </div>
                  </div>

                  {/* Fit Mode Switcher */}
                  <div className="pt-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider">Aspect Fitting:</span>
                    <div className="flex space-x-2">
                      <button
                        type="button"
                        onClick={() => setFitMode('cover')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                          fitMode === 'cover'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        Crop Fill
                      </button>
                      <button
                        type="button"
                        onClick={() => setFitMode('contain')}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                          fitMode === 'contain'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        Fit Whole
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-xs uppercase tracking-wider cursor-pointer transition-all"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 flex items-center space-x-2 cursor-pointer transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Save Photo Changes</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
