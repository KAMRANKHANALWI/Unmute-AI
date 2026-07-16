"use client";

import { useRef, useState } from "react";

interface UploadSectionProps {
  onUpload: (file: File) => void;
  loading: boolean;
}

export default function UploadSection({
  onUpload,
  loading,
}: UploadSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);

    onUpload(file);
  }

  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Choose Audio"}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        hidden
        onChange={handleFileChange}
      />

      {selectedFile && (
        <p className="text-sm text-zinc-400">{selectedFile.name}</p>
      )}
    </div>
  );
}
