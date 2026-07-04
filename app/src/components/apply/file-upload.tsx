"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Loader2, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { useUploadThing } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  endpoint: "resumeUploader" | "iitCardUploader";
  value?: string;
  fileName?: string;
  onChange: (url: string | undefined, fileName?: string) => void;
  accept: string;
  helperText: string;
  error?: string;
}

export function FileUpload({
  endpoint,
  value,
  fileName,
  onChange,
  accept,
  helperText,
  error,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [localName, setLocalName] = useState<string | undefined>(fileName);

  const { startUpload, isUploading } = useUploadThing(endpoint, {
    onClientUploadComplete: (res) => {
      const file = res?.[0];
      if (file) {
        onChange(file.url, file.name);
        toast.success(`${file.name} uploaded`);
      }
    },
    onUploadError: (err) => {
      toast.error(err.message || "Upload failed. Please try again.");
    },
  });

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0];
      if (!file) return;
      setLocalName(file.name);
      startUpload([file]);
    },
    [startUpload]
  );

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className={cn(
          "relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-surface-light/40 px-6 py-8 text-center transition-colors duration-200",
          dragActive ? "border-brand-accent bg-brand-accent/5" : "border-border hover:border-brand-accent/30",
          error && "border-red-500/70"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <AnimatePresence mode="wait">
          {isUploading ? (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <Loader2 className="h-6 w-6 animate-spin text-brand-accent" />
              <span className="text-sm text-muted">Uploading...</span>
            </motion.div>
          ) : value ? (
            <motion.div
              key="uploaded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex w-full items-center justify-between gap-3 rounded-lg bg-black/5 px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText className="h-4 w-4 shrink-0 text-brand-accent" />
                <span className="truncate text-sm text-foreground">{localName ?? "File uploaded"}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(undefined, undefined);
                  setLocalName(undefined);
                  if (inputRef.current) inputRef.current.value = "";
                }}
                className="shrink-0 rounded-full p-1 text-muted transition-colors hover:bg-black/10 hover:text-foreground"
                aria-label="Remove file"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-2"
            >
              <UploadCloud className="h-6 w-6 text-muted" />
              <span className="text-sm text-foreground/80">
                <span className="text-brand-accent">Click to upload</span> or drag and drop
              </span>
              <span className="text-xs text-muted">{helperText}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
