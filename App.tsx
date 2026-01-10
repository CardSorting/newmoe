import React, { useState } from 'react';
import { Sparkles, Wand2, Download, RefreshCw, AlertCircle, ArrowLeft, Info, Gem, Languages, Presentation, FileImage, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { editImageWithGemini } from './services/geminiService';
import { GeneratedImageResult, MASTER_PROMPT, getSlidePrompts } from './types';

type Step = 'upload' | 'processing' | 'result';
type Mode = 'poster' | 'slideshow';

const LANGUAGES = [
  { code: 'English', label: 'English' },
  { code: 'Japanese', label: 'Japanese (日本語)' },
  { code: 'Spanish', label: 'Spanish (Español)' },
  { code: 'French', label: 'French (Français)' },
  { code: 'German', label: 'German (Deutsch)' },
  { code: 'Chinese (Simplified)', label: 'Chinese (简体中文)' },
  { code: 'Korean', label: 'Korean (한국어)' },
  { code: 'Russian', label: 'Russian (Русский)' },
  { code: 'Portuguese', label: 'Portuguese (Português)' },
  { code: 'Indonesian', label: 'Indonesian (Bahasa Indonesia)' },
];

const LOADING_MESSAGES = [
  "Summoning Nekomimi guides...",
  "Analyzing image structure...",
  "Designing kawaii layout...",
  "Simplifying concepts for kids...",
  "Drawing cute diagrams...",
  "Mixing pastel colors...",
  "Adding educational sparkles...",
  "Polishing vector lines...",
  "Finalizing the magic..."
];

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [language, setLanguage] = useState<string>('English');
  const [mode, setMode] = useState<Mode>('poster');
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // Changed to array to support slideshow
  const [generatedImages, setGeneratedImages] = useState<GeneratedImageResult[]>([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Processing state
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setGeneratedImages([]);
    setError(null);
  };

  const checkApiKey = async () => {
    if (window.aistudio) {
      try {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await window.aistudio.openSelectKey();
        }
        return true;
      } catch (err) {
        console.error("API Key selection failed or cancelled", err);
        setError("You need to select a valid API Key to use the model.");
        return false;
      }
    }
    return true; // Fallback for dev env
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    const hasKey = await checkApiKey();
    if (!hasKey) return;
    
    setCurrentStep('processing');
    setError(null);
    setGeneratedImages([]);
    setProgress(0);
    setActiveSlideIndex(0);
    
    setLoadingMessage(LOADING_MESSAGES[0]);

    // UI Progress simulation (will be overridden by actual progress steps)
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return prev;
        const remaining = 100 - prev;
        const jump = Math.max(0.1, Math.random() * (remaining * 0.05)); 
        return Math.min(95, prev + jump);
      });
    }, 400);

    // Message cycling
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      msgIndex = (msgIndex + 1) % LOADING_MESSAGES.length;
      setLoadingMessage(LOADING_MESSAGES[msgIndex]);
    }, 2000);

    try {
      const results: GeneratedImageResult[] = [];

      if (mode === 'poster') {
        const languageInstruction = `\n\nOUTPUT LANGUAGE RULE: The entire infographic text MUST be written in ${language}. Ensure cultural nuances, educational terms, and slang are adapted specifically for this language audience.`;
        const finalPrompt = MASTER_PROMPT + languageInstruction;
        
        const result = await editImageWithGemini(selectedFile, finalPrompt);
        results.push(result);
      } else {
        // Slideshow Mode
        const prompts = getSlidePrompts(language);
        // We execute sequentially to avoid rate limits and better progress tracking
        for (let i = 0; i < prompts.length; i++) {
          setLoadingMessage(`Generating Slide ${i + 1} of ${prompts.length}...`);
          // Jump progress based on slide completion
          setProgress(10 + (i / prompts.length) * 80); 
          
          const result = await editImageWithGemini(selectedFile, prompts[i]);
          results.push(result);
        }
      }
      
      // Complete progress
      setProgress(100);
      setLoadingMessage("Magic complete!");
      
      setTimeout(() => {
        setGeneratedImages(results);
        setCurrentStep('result');
        clearInterval(progressInterval);
        clearInterval(msgInterval);
      }, 600);
      
    } catch (err: any) {
      console.error(err);
      const errorMessage = err.message || JSON.stringify(err);
      
      if (errorMessage.includes("403") || errorMessage.includes("PERMISSION_DENIED")) {
        if (window.aistudio) {
           try {
            await window.aistudio.openSelectKey();
            setError("Permission denied. We've opened the key selector—please ensure you select a valid PAID project key and try again.");
           } catch (e) {
             setError("Permission denied (403). Please check your API Key.");
           }
        } else {
           setError("Permission denied (403). Please check your API Key.");
        }
      } else {
        setError(err.message || "Something went wrong during generation.");
      }
      
      setCurrentStep('upload');
      clearInterval(progressInterval);
      clearInterval(msgInterval);
    }
  };

  const handleDownloadCurrent = () => {
    if (generatedImages.length === 0) return;
    const currentImage = generatedImages[activeSlideIndex];
    const link = document.createElement('a');
    link.href = currentImage.imageUrl;
    const suffix = mode === 'slideshow' ? `-slide-${activeSlideIndex + 1}` : '';
    link.download = `nekomimi-magic${suffix}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadAll = () => {
    // Simple implementation: Trigger multiple downloads
    generatedImages.forEach((img, idx) => {
        const link = document.createElement('a');
        link.href = img.imageUrl;
        link.download = `nekomimi-magic-slide-${idx + 1}-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
  };

  const handleStartOver = () => {
    setCurrentStep('upload');
    setGeneratedImages([]);
    setActiveSlideIndex(0);
  };

  return (
    <div className="min-h-screen pb-20 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-brand-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="font-display font-bold text-xl text-gray-800 tracking-tight">
              Meow<span className="text-brand-500">ACC</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
                <span className={`px-2 py-1 rounded-full ${currentStep === 'upload' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>1. Source</span>
                <span className="text-gray-300">→</span>
                <span className={`px-2 py-1 rounded-full ${currentStep === 'processing' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>2. Magic</span>
                <span className="text-gray-300">→</span>
                <span className={`px-2 py-1 rounded-full ${currentStep === 'result' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}>3. Result</span>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-2xl mx-auto">
          
          {/* STEP 1: UPLOAD */}
          {currentStep === 'upload' && (
            <div className="animate-fade-in-up space-y-8">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold border border-violet-200">
                  <Gem className="w-3 h-3" />
                  POWERED BY GEMINI 3 PRO
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
                  Turn ideas into <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-600">
                    Kawaii Educational Art
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg mx-auto">
                  Upload an image to transform it into a professional Nekomimi children's educational poster or slideshow.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-xl shadow-brand-100/50 border border-brand-50 overflow-hidden">
                <div className="p-6 space-y-6">
                  <div className="min-h-[320px]">
                    <div className="animate-fade-in-up">
                      <ImageUploader 
                        onImageSelect={handleImageSelect}
                        selectedFile={selectedFile}
                        onClear={handleClearImage}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-xl text-sm border border-red-100 animate-fade-in-up">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Format Mode Selector */}
                        <div className="flex flex-col gap-2">
                           <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Format</label>
                           <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
                              <button
                                onClick={() => setMode('poster')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-bold transition-all ${mode === 'poster' ? 'bg-white text-brand-600 shadow-sm border border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
                              >
                                <FileImage className="w-4 h-4" />
                                Poster
                              </button>
                              <button
                                onClick={() => setMode('slideshow')}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-bold transition-all ${mode === 'slideshow' ? 'bg-white text-brand-600 shadow-sm border border-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
                              >
                                <Presentation className="w-4 h-4" />
                                Slideshow
                              </button>
                           </div>
                        </div>

                        {/* Language Selector */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Language</label>
                            <div className="flex items-center justify-between px-4 py-2 bg-gray-50 rounded-xl border border-gray-100 h-[42px]">
                                <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                                    <Languages className="w-4 h-4" />
                                </div>
                                <select 
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    className="bg-transparent text-gray-800 text-sm font-bold focus:outline-none cursor-pointer w-full text-right"
                                >
                                    {LANGUAGES.map(lang => (
                                    <option key={lang.code} value={lang.code}>{lang.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <Button 
                      onClick={handleGenerate}
                      isLoading={false}
                      disabled={!selectedFile}
                      className="w-full py-4 text-lg shadow-xl shadow-brand-500/20"
                      leftIcon={<Wand2 className="w-5 h-5" />}
                    >
                      {mode === 'poster' ? 'Transform with Magic' : 'Generate Slideshow (8x)'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PROCESSING */}
          {currentStep === 'processing' && (
            <div className="animate-fade-in-up flex flex-col items-center justify-center min-h-[500px] text-center space-y-12">
              <div className="relative">
                {/* Magic Portal Animation */}
                <div className="absolute inset-0 bg-brand-500 blur-[80px] opacity-20 animate-pulse-slow"></div>
                <div className="w-48 h-48 relative">
                   <div className="absolute inset-0 border-4 border-brand-200/50 rounded-full animate-[spin_8s_linear_infinite]"></div>
                   <div className="absolute inset-2 border-4 border-dashed border-brand-400/60 rounded-full animate-[spin_12s_linear_infinite_reverse]"></div>
                   <div className="absolute inset-4 border-2 border-brand-300/40 rounded-full animate-pulse"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                     <Sparkles className="w-16 h-16 text-brand-500 animate-bounce" />
                   </div>
                </div>
              </div>
              
              <div className="space-y-4 max-w-sm mx-auto w-full">
                <h3 className="text-2xl font-display font-bold text-gray-800">
                  Creating Magic...
                </h3>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-brand-400 to-purple-500 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-gray-500 font-medium animate-pulse">
                  {loadingMessage}
                </p>
                {mode === 'slideshow' && (
                    <p className="text-xs text-gray-400">Slideshow generation takes longer as we craft 8 detailed slides.</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: RESULT */}
          {currentStep === 'result' && generatedImages.length > 0 && (
            <div className="animate-fade-in-up space-y-6">
              <div className="flex items-center justify-between">
                <Button 
                  onClick={handleStartOver}
                  variant="ghost"
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Create New
                </Button>
                <div className="flex gap-2">
                   <Button 
                    onClick={handleStartOver}
                    variant="secondary"
                    leftIcon={<RefreshCw className="w-4 h-4" />}
                  >
                    Try Again
                  </Button>
                  {mode === 'slideshow' ? (
                     <Button 
                        onClick={handleDownloadAll}
                        variant="primary"
                        leftIcon={<Download className="w-4 h-4" />}
                     >
                        Download All Slides
                     </Button>
                  ) : (
                    <Button 
                        onClick={handleDownloadCurrent}
                        variant="primary"
                        leftIcon={<Download className="w-4 h-4" />}
                    >
                        Download Poster
                    </Button>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-2 shadow-2xl shadow-brand-500/10 border border-brand-50">
                
                {/* Main Viewport */}
                <div className="relative group rounded-2xl overflow-hidden bg-gray-50 min-h-[400px] flex items-center justify-center">
                  <img 
                    src={generatedImages[activeSlideIndex].imageUrl} 
                    alt={`Result ${activeSlideIndex + 1}`} 
                    className="w-full h-auto object-contain max-h-[80vh]"
                  />
                  
                  {/* Slideshow Navigation Overlay */}
                  {generatedImages.length > 1 && (
                    <>
                      <button 
                        onClick={() => setActiveSlideIndex(prev => Math.max(0, prev - 1))}
                        disabled={activeSlideIndex === 0}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur text-gray-800 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed shadow-lg transition-all"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={() => setActiveSlideIndex(prev => Math.min(generatedImages.length - 1, prev + 1))}
                        disabled={activeSlideIndex === generatedImages.length - 1}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur text-gray-800 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed shadow-lg transition-all"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                      
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 backdrop-blur rounded-full text-white text-xs font-bold">
                        Slide {activeSlideIndex + 1} of {generatedImages.length}
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnails for Slideshow */}
                {generatedImages.length > 1 && (
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mt-2 px-1">
                        {generatedImages.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveSlideIndex(idx)}
                                className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeSlideIndex === idx ? 'border-brand-500 ring-2 ring-brand-200' : 'border-transparent opacity-70 hover:opacity-100'}`}
                            >
                                <img src={img.imageUrl} className="w-full h-full object-cover" alt={`Slide ${idx + 1}`} />
                            </button>
                        ))}
                    </div>
                )}
              </div>

              <div className="bg-brand-50/50 rounded-xl p-4 flex gap-3 text-sm text-brand-800 border border-brand-100">
                <Info className="w-5 h-5 flex-shrink-0 text-brand-500" />
                <p>
                  <strong>Tip:</strong> {mode === 'slideshow' ? 'You can download all slides at once or download individually by right-clicking.' : 'If the text is hard to read, try downloading the image. The original file is high-resolution!'}
                </p>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;