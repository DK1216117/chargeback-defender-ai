import React, { useState, useRef } from 'react';
import { UploadCloud, File, X, Check } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (filename: string) => void;
  acceptedTypes?: string;
  maxSizeMb?: number;
  label?: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  onFileSelect,
  acceptedTypes = '.pdf,.png,.jpg,.jpeg',
  maxSizeMb = 10,
  label = 'Upload evidence attachment'
}) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState<{ name: string; size: string; progress: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const simulateUpload = (fileName: string, fileSizeStr: string) => {
    setFile({ name: fileName, size: fileSizeStr, progress: 0 });
    let p = 0;
    const interval = setInterval(() => {
      p += 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        onFileSelect(fileName);
      }
      setFile((prev) => (prev ? { ...prev, progress: p } : null));
    }, 100);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      simulateUpload(droppedFile.name, formatBytes(droppedFile.size));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      simulateUpload(selectedFile.name, formatBytes(selectedFile.size));
    }
  };

  const clearFile = () => {
    setFile(null);
    onFileSelect('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-2">
      {label && <span className="text-xs font-semibold text-gray-400">{label}</span>}
      
      {!file ? (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed ${
            isDragActive ? 'border-purple-500/80 bg-purple-950/5' : 'border-white/5 bg-[#0d0d11]/40 hover:border-white/10'
          } rounded-xl p-6 text-center cursor-pointer transition-all duration-200`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptedTypes}
            onChange={handleFileInput}
            className="hidden"
          />
          <UploadCloud className="h-8 w-8 text-gray-500 mx-auto mb-2.5" />
          <p className="text-xs font-bold text-gray-300 mb-1">
            Drag and drop your file, or <span className="text-purple-400 hover:text-purple-300">browse</span>
          </p>
          <p className="text-[10px] text-gray-500 font-semibold">
            Supports PDF, PNG, JPG up to {maxSizeMb}MB
          </p>
        </div>
      ) : (
        <div className="border border-white/5 bg-[#0d0d11]/80 rounded-xl p-3.5 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-white/5 flex items-center justify-center text-purple-400 shrink-0">
            <File className="h-5 w-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-xs font-bold mb-1">
              <p className="text-gray-300 truncate">{file.name}</p>
              <span className="text-gray-500 font-semibold shrink-0">{file.size}</span>
            </div>
            
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-200"
                style={{ width: `${file.progress}%` }}
              />
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-1.5 pl-1">
            {file.progress === 100 ? (
              <span className="h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Check className="h-3.5 w-3.5" />
              </span>
            ) : null}
            <button
              onClick={clearFile}
              className="h-6 w-6 rounded-full hover:bg-white/5 flex items-center justify-center text-gray-500 hover:text-gray-300 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
