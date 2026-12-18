import React, { useState } from 'react';
import { Download, FileText, Check, AlertCircle, Copy, Loader2 } from 'lucide-react';

interface PdfDownloadButtonProps {
  url: string;
  filename: string;
  label: string;
  compactLabel?: string;
  title?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'subtle';
  icon?: 'download' | 'file';
  className?: string;
  showFallbackOnDone?: boolean;
}

export const PdfDownloadButton: React.FC<PdfDownloadButtonProps> = ({
  url,
  filename,
  label,
  compactLabel,
  title,
  variant = 'primary',
  icon = 'download',
  className = '',
  showFallbackOnDone = false,
}) => {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'done' | 'error'>('idle');
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    if (status === 'downloading') return;
    setStatus('downloading');
    setProgressPct(0);
    setErrorMsg(null);

    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} (${response.statusText || 'Failed to fetch PDF'})`);
      }

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        throw new Error('Server returned HTML instead of PDF. Please reload the page and try again.');
      }

      const totalBytes = Number(response.headers.get('content-length') || 0);
      let blob: Blob;

      if (response.body && typeof response.body.getReader === 'function') {
        const reader = response.body.getReader();
        const chunks: BlobPart[] = [];
        let received = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.byteLength;
            if (totalBytes > 0) {
              setProgressPct(Math.min(100, Math.round((received / totalBytes) * 100)));
            }
          }
        }
        blob = new Blob(chunks, { type: 'application/pdf' });
      } else {
        const buffer = await response.arrayBuffer();
        blob = new Blob([buffer], { type: 'application/pdf' });
      }

      if (blob.size < 1024) {
        throw new Error('Downloaded PDF appears empty.');
      }

      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = filename;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 15000);

      setStatus('done');
      setProgressPct(100);
      setTimeout(() => {
        setStatus((curr) => (curr === 'done' ? 'idle' : curr));
      }, 4500);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Download failed');
    }
  };

  const handleCopyLink = async () => {
    const fullUrl = `${window.location.origin}${url}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-75';

  const variantStyles = {
    primary: 'bg-[#1E3A8A] text-[#FBF9F5] hover:bg-[#172D6B]',
    secondary: 'border border-[#1C1917] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#EBE6DF]',
    outline: 'border border-[#1E3A8A] text-[#1E3A8A] bg-[#FBF9F5] hover:bg-[#1E3A8A] hover:text-[#FBF9F5]',
    subtle: 'border border-[#D6D0C6] text-[#1C1917] bg-[#FBF9F5] hover:bg-[#EBE6DF]',
  }[variant];

  const IconComp =
    status === 'downloading'
      ? Loader2
      : status === 'done'
        ? Check
        : status === 'error'
          ? AlertCircle
          : icon === 'file'
            ? FileText
            : Download;

  const iconClass = `w-4 h-4 shrink-0 ${
    status === 'downloading' ? 'animate-spin' : ''
  } ${icon === 'file' && variant !== 'primary' && status === 'idle' ? 'text-[#78350F]' : ''}`;

  return (
    <div className={className.includes('w-full') ? 'w-full' : 'inline-flex flex-col'}>
      <button
        type="button"
        onClick={handleDownload}
        disabled={status === 'downloading'}
        title={title || `Download ${filename}`}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        <IconComp className={iconClass} />
        {status === 'downloading' ? (
          <span>
            Downloading{progressPct !== null && progressPct > 0 ? ` ${progressPct}%` : '...'}
          </span>
        ) : status === 'done' ? (
          <span>PDF Ready</span>
        ) : compactLabel ? (
          <>
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">{compactLabel}</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </button>

      {(status === 'error' || (showFallbackOnDone && status === 'done')) && (
        <div className="mt-2 border border-[#D6D0C6] bg-[#FBF9F5] px-3 py-2 text-xs text-[#44403C] space-y-1.5">
          {status === 'error' && (
            <div className="text-[#991B1B] font-medium">{errorMsg}</div>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={url}
              download={filename}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1E3A8A] underline font-semibold"
            >
              Direct PDF link
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917]"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? 'URL copied' : 'Copy PDF URL'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
