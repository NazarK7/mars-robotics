import JSZip from 'jszip';
import { CV_MAX_MB } from '../config/forms';

const MAX_SIZE_BYTES = CV_MAX_MB * 1024 * 1024;
const SUSPICIOUS_PDF_TOKENS = ['/JavaScript', '/JS', '/OpenAction', '/Launch', '/AA'];

export interface ValidatedFile {
  ok: boolean;
  reason?: string;
  mimeType?: 'application/pdf' | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  extension?: 'pdf' | 'docx';
}

export async function validateCvFile(file: File): Promise<ValidatedFile> {
  if (file.size === 0 || file.size > MAX_SIZE_BYTES) {
    return { ok: false, reason: 'size' };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const isPdf = buffer.subarray(0, 5).toString('latin1') === '%PDF-';
  const isZip = buffer.subarray(0, 4).toString('latin1') === 'PK\x03\x04';

  if (isPdf) {
    const asLatin1 = buffer.toString('latin1');
    const hasSuspiciousContent = SUSPICIOUS_PDF_TOKENS.some((token) => asLatin1.includes(token));
    if (hasSuspiciousContent) return { ok: false, reason: 'pdf_active_content' };
    return { ok: true, mimeType: 'application/pdf', extension: 'pdf' };
  }

  if (isZip) {
    try {
      const zip = await JSZip.loadAsync(buffer);
      const isDocx = zip.file('word/document.xml') !== null;
      const hasMacro = zip.file('word/vbaProject.bin') !== null;
      if (!isDocx) return { ok: false, reason: 'not_docx' };
      if (hasMacro) return { ok: false, reason: 'docx_macro' };
      return {
        ok: true,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        extension: 'docx',
      };
    } catch {
      return { ok: false, reason: 'corrupt_zip' };
    }
  }

  return { ok: false, reason: 'unrecognized_type' };
}