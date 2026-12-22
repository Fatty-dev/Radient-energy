'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import type { Media } from '@/lib/supabase/types';

interface MediaLibraryProps {
  initialMedia: Media[];
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function MediaLibrary({ initialMedia }: MediaLibraryProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [media, setMedia] = useState<Media[]>(initialMedia);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>('');
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setMessage(null);

    const uploadedItems: Media[] = [];
    const errors: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploadProgress(`Uploading ${i + 1} of ${files.length}: ${file.name}`);

      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'uploads');

      try {
        const response = await fetch('/api/admin/media', {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          errors.push(`${file.name}: ${data.error}`);
        } else {
          uploadedItems.push(data);
        }
      } catch {
        errors.push(`${file.name}: Upload failed`);
      }
    }

    if (uploadedItems.length > 0) {
      setMedia((prev) => [...uploadedItems, ...prev]);
    }

    if (errors.length > 0) {
      setMessage({ type: 'error', text: errors.join('\n') });
    } else {
      setMessage({ type: 'success', text: `Successfully uploaded ${uploadedItems.length} file(s)` });
    }

    setIsUploading(false);
    setUploadProgress('');

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    router.refresh();
  };

  const handleDelete = async (item: Media) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      const response = await fetch(`/api/admin/media/${item.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete');
      }

      setMedia((prev) => prev.filter((m) => m.id !== item.id));
      setSelectedMedia(null);
      setMessage({ type: 'success', text: 'Image deleted' });
      router.refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setMessage({ type: 'success', text: 'Copied to clipboard!' });
    setTimeout(() => setMessage(null), 2000);
  };

  return (
    <div className="space-y-6">
      {message && (
        <div
          className={`rounded-lg p-4 text-sm whitespace-pre-line ${
            message.type === 'success'
              ? 'bg-green-50 text-green-600'
              : 'bg-red-50 text-red-600'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Upload Area */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-navy">Upload Images</h2>
            <p className="mt-1 text-sm text-slate-500">
              Supported formats: JPEG, PNG, GIF, WebP, SVG (max 5MB)
            </p>
          </div>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              disabled={isUploading}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                isUploading
                  ? 'bg-slate-100 text-slate-400'
                  : 'bg-leaf text-white hover:bg-leaf/90'
              }`}
            >
              {isUploading ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Uploading...
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Upload Images
                </>
              )}
            </label>
          </div>
        </div>
        {uploadProgress && (
          <p className="mt-3 text-sm text-slate-600">{uploadProgress}</p>
        )}
      </div>

      {/* Media Grid */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">
          Library ({media.length} {media.length === 1 ? 'image' : 'images'})
        </h2>

        {media.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No images yet. Upload some images to get started.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {media.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMedia(item)}
                className={`group relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                  selectedMedia?.id === item.id
                    ? 'border-leaf ring-2 ring-leaf/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Image
                  src={item.url}
                  alt={item.alt_text || item.original_filename}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selected Media Details */}
      {selectedMedia && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start gap-6">
            <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={selectedMedia.url}
                alt={selectedMedia.alt_text || selectedMedia.original_filename}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="font-semibold text-navy">{selectedMedia.original_filename}</h3>
                <p className="text-sm text-slate-500">
                  {formatFileSize(selectedMedia.size)} &middot; {formatDate(selectedMedia.created_at)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy">URL</label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={selectedMedia.url}
                    readOnly
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => copyToClipboard(selectedMedia.url)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedMedia)}
                  className="rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
