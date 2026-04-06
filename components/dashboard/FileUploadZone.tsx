'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Upload } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { toast } from 'sonner';

// تعيين الـ Worker من CDN
pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

interface FileUploadZoneProps {
  label: string;
  file: File | null;
  showErrors: boolean;
  onFileSelect: (file: File) => void;
  allowedTypes: string[];
}

export const FileUploadZone = ({
  label,
  file,
  showErrors,
  onFileSelect,
  allowedTypes,
}: FileUploadZoneProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const generatePreview = async () => {
      if (file.type.includes('image')) {
        setPreview(URL.createObjectURL(file));
      } else if (file.type === 'application/pdf') {
        const fileReader = new FileReader();
        fileReader.onload = async () => {
          const typedarray = new Uint8Array(fileReader.result as ArrayBuffer);
          const pdf = await pdfjsLib.getDocument(typedarray).promise;
          const page = await pdf.getPage(1);
          const viewport = page.getViewport({ scale: 0.4 });
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          canvas.height = viewport.height;
          canvas.width = viewport.width;
          if (context) {
            await page.render({
              canvasContext: context,
              viewport: viewport,
              canvas: canvas, // أضف هذا السطر هنا
            }).promise;
            setPreview(canvas.toDataURL());
          }
        };
        fileReader.readAsArrayBuffer(file);
      }
    };

    generatePreview();
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (allowedTypes.includes(selectedFile.type)) {
      onFileSelect(selectedFile);
    } else {
      toast.error('نوع الملف غير مدعوم . الرجاء اختيار صور png, jpg, jpeg او ملف pdf ');
      e.target.value = '';
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      className={`relative cursor-pointer border-2 border-dashed transition-all duration-300 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[200px] overflow-hidden
        ${!file && showErrors ? 'border-red-500 bg-red-50' : 'border-primary hover:bg-[#068E84]/5'}
        ${file ? 'border-solid' : ''}`}
    >
      <input
        type="file"
        ref={inputRef}
        className="hidden"
        accept={allowedTypes.join(',')}
        onChange={handleFileChange}
      />

      {preview && (
        <div className="absolute inset-0 z-0">
          <img src={preview} alt="preview" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className={`p-4 rounded-full mb-3 ${file ? 'bg-primary text-white' : 'bg-[#068E84]/10 text-primary'}`}
        >
          <Upload className="h-8 w-8" />
        </div>
        <p className="text-sm font-bold text-gray-700 px-2 leading-relaxed">
          {file ? file.name : label}
        </p>
      </div>
    </div>
  );
};
