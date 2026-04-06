// components/UploadBox.tsx
"use client";

import { Upload } from "lucide-react";

export default function UploadBox({ title, onChange, preview }: any) {
  return (
    <label className="border-2 border-dashed p-4 rounded-xl cursor-pointer text-center hover:bg-gray-50">
      <Upload className="mx-auto mb-2 text-teal-500" />

      {preview ? (
        <img src={preview} className="h-24 mx-auto rounded-lg object-cover" />
      ) : (
        <p className="text-sm text-gray-500">{title}</p>
      )}

      <input
        type="file"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const preview = URL.createObjectURL(file);
          onChange(file, preview);
        }}
      />
    </label>
  );
}