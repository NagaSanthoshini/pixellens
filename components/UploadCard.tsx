"use client";

import { Upload } from "lucide-react";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface UploadCardProps {
  onFileSelect: (file: File) => void;
}

export default function UploadCard({ onFileSelect }: UploadCardProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/jpg": [],
      "image/webp": [],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`w-full max-w-2xl cursor-pointer rounded-3xl border-2 border-dashed p-16 transition-all duration-300 ${
        isDragActive
          ? "border-blue-500 bg-blue-50"
          : "border-slate-300 bg-white hover:border-blue-400"
      }`}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center text-center">
        <div className="mb-6 rounded-full bg-blue-100 p-5">
          <Upload size={40} className="text-blue-600" />
        </div>

        <h2 className="text-2xl font-bold text-slate-900">Upload Image</h2>

        <p className="mt-3 text-slate-600">
          Click anywhere or drag & drop an image
        </p>

        <p className="mt-2 text-sm text-slate-500">PNG • JPG • JPEG • WEBP</p>
      </div>
    </div>
  );
}
