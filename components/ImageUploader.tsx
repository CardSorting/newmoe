import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedFile, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
    
    onImageSelect(file);
  };

  const handleClear = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClear();
  };

  if (selectedFile && previewUrl) {
    return (
      <div className="relative group rounded-2xl overflow-hidden border-2 border-brand-200 bg-white shadow-sm">
        <img 
          src={previewUrl} 
          alt="Original" 
          className="w-full h-64 sm:h-80 object-contain bg-gray-50"
        />
        <div className="absolute top-2 right-2">
          <button 
            onClick={handleClear}
            className="p-2 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-500 hover:text-red-500 rounded-full shadow-lg transition-colors border border-gray-100"
            title="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute bottom-0 inset-x-0 bg-white/90 backdrop-blur-md p-3 border-t border-gray-100">
           <p className="text-sm font-medium text-gray-700 truncate text-center">
            {selectedFile.name}
           </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative group cursor-pointer
        flex flex-col items-center justify-center
        h-64 sm:h-80 w-full
        rounded-2xl border-2 border-dashed
        transition-all duration-300 ease-in-out
        ${isDragging 
          ? 'border-brand-500 bg-brand-50' 
          : 'border-brand-200 bg-white hover:border-brand-400 hover:bg-brand-50/50'
        }
      `}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInput}
        accept="image/*"
        className="hidden"
      />
      
      <div className="flex flex-col items-center p-6 text-center space-y-4">
        <div className={`
          p-4 rounded-full transition-transform duration-300 group-hover:scale-110
          ${isDragging ? 'bg-brand-100 text-brand-600' : 'bg-brand-50 text-brand-400 group-hover:bg-brand-100 group-hover:text-brand-500'}
        `}>
          <Upload className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-lg font-display font-semibold text-gray-800 mb-1">
            Upload an image
          </h3>
          <p className="text-sm text-gray-500">
            Click to browse or drag and drop
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
          <ImageIcon className="w-3 h-3" />
          <span>Supports PNG, JPG, WEBP</span>
        </div>
      </div>
    </div>
  );
};