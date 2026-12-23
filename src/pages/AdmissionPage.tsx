import React, { useMemo, useRef, useState } from 'react';
import {
  GraduationCap,
  User,
  Users,
  Globe,
  MessageCircle,
  Mail,
  BookOpen,
  CalendarDays,
  Clock,
  Landmark,
  Copy,
  Check,
  UploadCloud,
  FileImage,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Star,
  Megaphone,
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { ADMISSION_SUPABASE_ANON_KEY, ADMISSION_SUPABASE_URL } from '../services/supabase';

// Dedicated anonymous client for public admission submissions. The shared
// website client persists an auth session (e.g. after admin login on the
// same browser); an expired session token makes storage uploads fail with
// 401 even though the public upload policy allows them. This client never
// carries a session, so the public insert/upload policies always apply.
const admissionClient =
  ADMISSION_SUPABASE_URL && ADMISSION_SUPABASE_ANON_KEY
    ? createClient(ADMISSION_SUPABASE_URL, ADMISSION_SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

/**
 * Al Hadi Online Quran Academy — Admission Form (/admission)
 *
 * Submissions are saved to the academy's existing Supabase project:
 * a row in the `admissions` table and the payment receipt in the private
 * `admission-receipts` storage bucket. Row Level Security allows public
 * INSERT only — student records cannot be read from the website.
 * One-time setup: docs/admission-supabase-setup.sql
 */

const COURSES = [
  'Noorani Qaida',
  'Quran Reading with Tajweed (Nazra)',
  'Translation and Tafseer',
  'Hifz-ul-Quran',
  'Basic Islamic Studies',
] as const;

const SCHEDULE_OPTIONS = ['3 Days a Week', '5 Days a Week'] as const;

const TRIAL_OPTIONS = ['Excellent', 'Good', 'Average', 'Not taken yet'] as const;

const HEARD_FROM_OPTIONS = ['Facebook', 'YouTube', 'Google', 'Friend or Family', 'Other'] as const;
// Fee is flat $60/month for BOTH schedules (owner's instruction, 23 Dec 2026).
const MONTHLY_FEE = '$60 USD per month';

const BANK = {
  name: 'Allied Bank Limited',
  title: 'Ubaid Ullah',
  iban: 'PK60ABPA0010053150040012',
  // Number to write alongside the IBAN payment (not JazzCash/EasyPaisa).
  mobile: '+92 300 4875992',
};

const PAYPAL = {
  name: 'Ubaid Ullah',
  link: 'https://paypal.me/ubaidullah992',
  display: 'paypal.me/ubaidullah992',
};

const ACADEMY_WHATSAPP = '923324875992';

const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png'];
const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

/**
 * Shrink the receipt photo before upload. Parents often submit on slow
 * mobile data, where a 500 KB+ screenshot can time out; a max-1600px
 * JPEG at quality 0.82 is typically 100–250 KB and still clearly
 * readable. Re-encoding also normalises Android file.type quirks
 * (empty or non-standard MIME) that the storage bucket would reject.
 * Falls back to the original file if anything goes wrong.
 */
async function prepareReceiptUpload(
  file: File
): Promise<{ body: Blob; contentType: string; ext: string }> {
  const fallback = (): { body: Blob; contentType: string; ext: string } => {
    const isPng =
      file.type === 'image/png' || file.name.toLowerCase().endsWith('.png');
    return {
      body: file,
      contentType: isPng ? 'image/png' : 'image/jpeg',
      ext: isPng ? 'png' : 'jpg',
    };
  };

  try {
    let bitmap: ImageBitmap | null = null;
    let img: HTMLImageElement | null = null;
    let objectUrl: string | null = null;
    let width = 0;
    let height = 0;

    if (typeof createImageBitmap === 'function') {
      try {
        bitmap = await createImageBitmap(file);
        width = bitmap.width;
        height = bitmap.height;
      } catch {
        bitmap = null;
      }
    }
    if (!bitmap) {
      objectUrl = URL.createObjectURL(file);
      img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('image load failed'));
        el.src = objectUrl as string;
      });
      width = img.naturalWidth;
      height = img.naturalHeight;
    }
    if (!width || !height) throw new Error('image has no size');

    const scale = Math.min(1, 1600 / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas unavailable');
    ctx.fillStyle = '#ffffff'; // PNG transparency -> white, not black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap ?? (img as HTMLImageElement), 0, 0, canvas.width, canvas.height);
    bitmap?.close();
    if (objectUrl) URL.revokeObjectURL(objectUrl);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.82)
    );
    if (!blob) return fallback();
    // Keep the original only when it is already a valid, smaller JPEG/PNG.
    if (blob.size >= file.size && ACCEPTED_TYPES.includes(file.type)) {
      return fallback();
    }
    return { body: blob, contentType: 'image/jpeg', ext: 'jpg' };
  } catch {
    return fallback();
  }
}

/** Network-type failures are worth one retry; policy/4xx errors are not. */
function isRetryableUploadError(error: unknown): boolean {
  const e = error as { status?: number; statusCode?: number | string; message?: string };
  const status = Number(e?.status ?? e?.statusCode ?? 0);
  if (status === 429 || status >= 500) return true;
  if (status >= 400 && status < 500) return false;
  const msg = (e?.message || '').toLowerCase();
  return (
    !status ||
    msg.includes('network') ||
    msg.includes('fetch') ||
    msg.includes('timeout') ||
    msg.includes('timed out') ||
    msg.includes('failed')
  );
}

const TIME_ZONES = [
  'Asia/Karachi (Pakistan)',
  'Asia/Dubai (UAE)',
  'Asia/Riyadh (Saudi Arabia)',
  'Europe/London (UK)',
  'Europe/Berlin (Germany)',
  'America/New_York (USA — Eastern)',
  'America/Chicago (USA — Central)',
  'America/Denver (USA — Mountain)',
  'America/Los_Angeles (USA — Pacific)',
  'America/Toronto (Canada — Eastern)',
  'America/Vancouver (Canada — Pacific)',
  'Australia/Sydney (Australia)',
  'Other (mention in timing)',
];

interface FormState {
  studentName: string;
  parentName: string;
  age: string;
  country: string;
  whatsapp: string;
  email: string;
  course: string;
  classesPerWeek: string;
  joiningDate: string;
  preferredTiming: string;
  timeZone: string;
  trialFeedback: string;
  heardFrom: string;
  paymentMethod: 'Bank Transfer' | 'PayPal' | '';
  paymentStatus: 'Paid' | 'Not Paid Yet' | '';
}

type FieldErrors = Partial<Record<keyof FormState | 'receipt', string>>;

const inputClass = (hasError?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3.5 min-h-[52px] text-base sm:text-[15px] text-[#0E2145] placeholder:text-slate-400 outline-none transition focus:ring-4 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-[#176BC4] focus:ring-blue-100'
  }`;

const labelClass = 'block text-sm font-semibold text-[#0E2145] mb-1.5';
const errorClass = 'mt-1.5 flex items-center gap-1 text-[13px] font-medium text-red-600';

export const AdmissionPage: React.FC = () => {
  const detectedZone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch {
      return '';
    }
  }, []);

  const [form, setForm] = useState<FormState>({
    studentName: '',
    parentName: '',
    age: '',
    country: '',
    whatsapp: '',
    email: '',
    course: '',
    classesPerWeek: '',
    joiningDate: '',
    preferredTiming: '',
    timeZone: TIME_ZONES.find((z) => z.startsWith(detectedZone)) || '',
    trialFeedback: '',
    heardFrom: '',
    paymentMethod: '',
    paymentStatus: '',
  });
  const [receipt, setReceipt] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitPhase, setSubmitPhase] = useState<'idle' | 'uploading' | 'saving'>('idle');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState<'bank' | 'paypal' | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateReceipt = (file: File): string | null => {
    const ext = '.' + (file.name.split('.').pop() || '').toLowerCase();
    if (!ACCEPTED_TYPES.includes(file.type) && !ACCEPTED_EXTENSIONS.includes(ext)) {
      return 'Only JPG, JPEG or PNG images are accepted.';
    }
    if (file.size > MAX_RECEIPT_BYTES) {
      return 'File is too large. Maximum size is 5 MB.';
    }
    if (file.size === 0) {
      return 'The selected file is empty. Please choose the receipt image again.';
    }
    return null;
  };

  const handleReceiptChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setReceipt(null);
      return;
    }
    const problem = validateReceipt(file);
    if (problem) {
      setReceipt(null);
      setErrors((prev) => ({ ...prev, receipt: problem }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setReceipt(file);
    setErrors((prev) => ({ ...prev, receipt: undefined }));
  };

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (!form.studentName.trim()) next.studentName = "Please enter the student's full name.";
    if (!form.parentName.trim()) next.parentName = "Please enter the parent's name.";
    const age = Number(form.age);
    if (!form.age.trim() || Number.isNaN(age) || age < 3 || age > 100) {
      next.age = "Please enter the student's age (3–100).";
    }
    if (!form.country.trim()) next.country = 'Please enter your country.';
    const digits = form.whatsapp.replace(/[^0-9]/g, '');
    if (!form.whatsapp.trim().startsWith('+') || digits.length < 10 || digits.length > 15) {
      next.whatsapp = 'Please enter WhatsApp number with country code, e.g. +92 300 1234567.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.course) next.course = 'Please select a course.';
    if (!form.classesPerWeek) next.classesPerWeek = 'Please select 3 or 5 days per week.';
    if (!form.joiningDate) {
      next.joiningDate = 'Please select your joining date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(form.joiningDate + 'T00:00:00');
      if (Number.isNaN(chosen.getTime()) || chosen < today) {
        next.joiningDate = 'Please choose today or a future date for joining.';
      }
    }
    if (!form.preferredTiming.trim()) next.preferredTiming = 'Please enter your preferred class timing.';
    if (!form.timeZone) next.timeZone = 'Please select your time zone.';
    if (!form.trialFeedback) next.trialFeedback = 'Please tell us how the trial class was.';
    if (!form.heardFrom) next.heardFrom = 'Please tell us how you heard about us.';
    if (!form.paymentMethod) next.paymentMethod = 'Please select how you will pay — Bank Transfer or PayPal.';
    if (!form.paymentStatus) next.paymentStatus = 'Please select your payment status.';
    if (form.paymentStatus === 'Paid' && !receipt) {
      next.receipt = 'You selected "Paid" — please upload your payment receipt screenshot.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const copyPaymentDetails = async (method: 'bank' | 'paypal') => {
    const text =
      method === 'bank'
        ? `Bank Name: ${BANK.name}\n` +
          `Account Title: ${BANK.title}\n` +
          `IBAN: ${BANK.iban}\n` +
          `Mobile Number: ${BANK.mobile}\n` +
          `Monthly Fee: ${MONTHLY_FEE}`
        : `PayPal: ${PAYPAL.link}\n` +
          `Name: ${PAYPAL.name}\n` +
          `Monthly Fee: ${MONTHLY_FEE}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(method);
      setTimeout(() => setCopied(null), 2500);
    } catch {
      setSubmitError('Copy failed on this device. Please copy the payment details manually.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSubmitted) return; // prevent duplicate submissions
    setSubmitError('');
    if (!validate()) {
      document
        .querySelector('[data-field-error="true"]')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (!admissionClient) {
      setSubmitError(
        'Online submission is not connected yet. Please send your admission details on WhatsApp +92 332 4875992 and our team will complete your admission.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      // Spam protection: honeypot field must stay empty for real parents.
      if (honeypotRef.current?.value) {
        setIsSubmitted(true);
        return;
      }

      // 1. Upload the payment receipt to the private bucket (if provided).
      //    Compressed first (slow mobile data), retried once on network
      //    failure. Same path on retry: a 409 means the first attempt
      //    actually landed, so the receipt exists and we can proceed.
      let receiptPath: string | null = null;
      if (receipt) {
        setSubmitPhase('uploading');
        const prepared = await prepareReceiptUpload(receipt);
        const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${prepared.ext}`;
        const attemptUpload = () =>
          admissionClient.storage
            .from('admission-receipts')
            .upload(path, prepared.body, {
              contentType: prepared.contentType,
              upsert: false,
            });

        let { error: uploadError } = await attemptUpload();
        if (uploadError && isRetryableUploadError(uploadError)) {
          await new Promise((resolve) => setTimeout(resolve, 1500));
          const retry = await attemptUpload();
          const retryStatus = Number(
            (retry.error as { status?: number; statusCode?: number | string } | null)
              ?.status ??
              (retry.error as { statusCode?: number | string } | null)?.statusCode ??
              0
          );
          uploadError = retryStatus === 409 ? null : retry.error;
        }
        if (uploadError) {
          const err = uploadError as { status?: number; statusCode?: number | string; message?: string };
          const detail = [err.status ?? err.statusCode, err.message].filter(Boolean).join(' ');
          throw new Error(
            `Payment receipt upload failed. Please check your internet connection and try again — a slow connection can interrupt the upload.${detail ? ` (Error: ${detail})` : ''}`
          );
        }
        receiptPath = path;
      }

      // 2. Save the admission record.
      setSubmitPhase('saving');
      const { error: insertError } = await admissionClient.from('admissions').insert({
        student_name: form.studentName.trim(),
        parent_name: form.parentName.trim(),
        age: Number(form.age),
        country: form.country.trim(),
        whatsapp: form.whatsapp.trim(),
        email: form.email.trim(),
        course: form.course,
        classes_per_week: form.classesPerWeek,
        joining_date: form.joiningDate,
        preferred_timing: form.preferredTiming.trim(),
        time_zone: form.timeZone,
        trial_feedback: form.trialFeedback,
        heard_from: form.heardFrom,
        monthly_fee: MONTHLY_FEE,
        payment_method: form.paymentMethod,
        payment_status: form.paymentStatus,
        receipt_path: receiptPath,
      });
      if (insertError) {
        throw new Error('Submission failed. Please try again.');
      }
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message
          ? `${err.message} If the problem continues, please WhatsApp us at +92 332 4875992.`
          : 'Something went wrong while submitting. Please try again, or WhatsApp us at +92 332 4875992.'
      );
    } finally {
      setIsSubmitting(false);
      setSubmitPhase('idle');
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#EAF3FB] via-white to-[#EAF7F0] py-16 px-4">
        <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-6 sm:p-12 text-center shadow-xl shadow-blue-100">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 className="h-11 w-11 text-[#0A9A63]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0E2145]">
            Thank you for choosing Al Hadi Online Quran Academy!
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Your admission application has been successfully submitted. Our team will
            review your information and contact you shortly on your WhatsApp number.
          </p>
          <p className="mt-4 font-semibold text-[#086A47]">JazakAllah Khair!</p>
          <a
            href={`https://wa.me/${ACADEMY_WHATSAPP}?text=${encodeURIComponent(
              `Assalamu Alaikum, I have submitted the admission form for ${form.studentName.trim()} (${form.course}, ${form.classesPerWeek}). Please confirm our admission. JazakAllah Khair!`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full sm:w-auto sm:inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#0A9A63] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-200 transition hover:bg-[#086A47]"
          >
            <MessageCircle className="h-5 w-5" /> Confirm on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF3FB] via-white to-[#EAF7F0] py-8 sm:py-14 px-3 sm:px-4 relative overflow-hidden">
      <div className="absolute top-10 right-10 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-blue-200 text-[#176BC4] text-xs font-extrabold uppercase tracking-wider mb-4 shadow-sm">
            <GraduationCap className="h-4 w-4" /> Admissions Open
          </div>
          <h1 className="text-[28px] leading-snug sm:text-4xl sm:leading-tight font-bold text-[#0E2145] leading-tight">
            Al Hadi Online Quran Academy
          </h1>
          <p className="mt-2 text-lg font-semibold text-[#176BC4]">Admission Form</p>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 max-w-xl mx-auto">
            1-on-1 live online Quran classes with certified tutors. Please fill in
            the form below completely — our team will review your application and
            confirm your admission shortly, InshaAllah.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-10 shadow-xl shadow-blue-100/60 space-y-8 sm:space-y-10"
        >
          {/* Honeypot — hidden from humans, catches bots */}
          <input
            ref={honeypotRef}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {/* 1. Student Information */}
          <section>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <User className="h-5 w-5 text-[#176BC4]" /> Student Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div data-field-error={!!errors.studentName}>
                <label htmlFor="studentName" className={labelClass}>Student's Full Name *</label>
                <input id="studentName" className={inputClass(errors.studentName)} value={form.studentName}
                  onChange={(e) => setField('studentName', e.target.value)} placeholder="e.g. Muhammad Ahmed" autoComplete="name" />
                {errors.studentName && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.studentName}</p>}
              </div>
              <div data-field-error={!!errors.parentName}>
                <label htmlFor="parentName" className={labelClass}>Parent's Name *</label>
                <input id="parentName" className={inputClass(errors.parentName)} value={form.parentName}
                  onChange={(e) => setField('parentName', e.target.value)} placeholder="e.g. Ahmed Khan" />
                {errors.parentName && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.parentName}</p>}
              </div>
              <div data-field-error={!!errors.age}>
                <label htmlFor="age" className={labelClass}>Student's Age *</label>
                <input id="age" type="number" min={3} max={100} className={inputClass(errors.age)} value={form.age}
                  onChange={(e) => setField('age', e.target.value)} placeholder="e.g. 8" />
                {errors.age && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.age}</p>}
              </div>
              <div data-field-error={!!errors.country}>
                <label htmlFor="country" className={labelClass}>Country *</label>
                <input id="country" className={inputClass(errors.country)} value={form.country}
                  onChange={(e) => setField('country', e.target.value)} placeholder="e.g. United Kingdom" autoComplete="country-name" />
                {errors.country && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.country}</p>}
              </div>
              <div data-field-error={!!errors.whatsapp}>
                <label htmlFor="whatsapp" className={labelClass}>
                  <span className="inline-flex items-center gap-1"><MessageCircle className="h-4 w-4 text-[#0A9A63]" /> WhatsApp Number (with country code) *</span>
                </label>
                <input id="whatsapp" type="tel" className={inputClass(errors.whatsapp)} value={form.whatsapp}
                  onChange={(e) => setField('whatsapp', e.target.value)} placeholder="e.g. +44 7700 900123" autoComplete="tel" />
                {errors.whatsapp && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.whatsapp}</p>}
              </div>
              <div data-field-error={!!errors.email}>
                <label htmlFor="email" className={labelClass}>
                  <span className="inline-flex items-center gap-1"><Mail className="h-4 w-4 text-[#176BC4]" /> Email Address *</span>
                </label>
                <input id="email" type="email" className={inputClass(errors.email)} value={form.email}
                  onChange={(e) => setField('email', e.target.value)} placeholder="e.g. parent@example.com" autoComplete="email" />
                {errors.email && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.email}</p>}
              </div>
            </div>
          </section>

          {/* 2. Course Selection */}
          <section data-field-error={!!errors.course}>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <BookOpen className="h-5 w-5 text-[#176BC4]" /> Select Course *
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {COURSES.map((course) => {
                const selected = form.course === course;
                return (
                  <button
                    key={course}
                    type="button"
                    onClick={() => setField('course', course)}
                    aria-pressed={selected}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 min-h-[52px] text-left text-[15px] font-medium transition ${
                      selected
                        ? 'border-[#176BC4] bg-blue-50 text-[#0E2145] ring-4 ring-blue-100'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${selected ? 'border-[#176BC4]' : 'border-slate-300'}`}>
                      {selected && <span className="h-2.5 w-2.5 rounded-full bg-[#176BC4]" />}
                    </span>
                    {course}
                  </button>
                );
              })}
            </div>
            {errors.course && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.course}</p>}
          </section>

          {/* 3. Class Schedule */}
          <section>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <CalendarDays className="h-5 w-5 text-[#176BC4]" /> Class Schedule
            </h2>
            <div className="mb-5" data-field-error={!!errors.classesPerWeek}>
              <span className={labelClass}>Classes per Week *</span>
              <div className="grid grid-cols-2 gap-3">
                {SCHEDULE_OPTIONS.map((option) => {
                  const selected = form.classesPerWeek === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setField('classesPerWeek', option)}
                      aria-pressed={selected}
                      className={`flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border px-2 sm:px-4 py-3.5 min-h-[52px] text-sm sm:text-[15px] font-semibold whitespace-nowrap transition ${
                        selected
                          ? 'border-[#176BC4] bg-blue-50 text-[#0E2145] ring-4 ring-blue-100'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      <CalendarDays className="h-4 w-4 shrink-0" /> {option}
                    </button>
                  );
                })}
              </div>
              {errors.classesPerWeek && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.classesPerWeek}</p>}
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div data-field-error={!!errors.joiningDate}>
                <label htmlFor="joiningDate" className={labelClass}>
                  <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4 text-[#176BC4]" /> Joining Date *</span>
                </label>
                <input id="joiningDate" type="date" min={new Date().toISOString().slice(0, 10)} className={inputClass(errors.joiningDate)} value={form.joiningDate}
                  onChange={(e) => setField('joiningDate', e.target.value)} />
                {errors.joiningDate && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.joiningDate}</p>}
              </div>
              <div data-field-error={!!errors.preferredTiming}>
                <label htmlFor="preferredTiming" className={labelClass}>
                  <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4 text-[#176BC4]" /> Preferred Class Timing *</span>
                </label>
                <input id="preferredTiming" className={inputClass(errors.preferredTiming)} value={form.preferredTiming}
                  onChange={(e) => setField('preferredTiming', e.target.value)} placeholder="e.g. 6:00 PM – 8:00 PM" />
                {errors.preferredTiming && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.preferredTiming}</p>}
              </div>
              <div data-field-error={!!errors.timeZone}>
                <label htmlFor="timeZone" className={labelClass}>
                  <span className="inline-flex items-center gap-1"><Globe className="h-4 w-4 text-[#176BC4]" /> Time Zone / Country *</span>
                </label>
                <select id="timeZone" className={inputClass(errors.timeZone)} value={form.timeZone}
                  onChange={(e) => setField('timeZone', e.target.value)}>
                  <option value="">Select your time zone</option>
                  {TIME_ZONES.map((zone) => (
                    <option key={zone} value={zone}>{zone}</option>
                  ))}
                </select>
                {errors.timeZone && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.timeZone}</p>}
              </div>
            </div>
          </section>

          {/* 4. Trial Class & How You Heard About Us */}
          <section>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <Star className="h-5 w-5 text-[#176BC4]" /> Trial Class
            </h2>
            <div className="mb-5" data-field-error={!!errors.trialFeedback}>
              <span className={labelClass}>How was the trial class? *</span>
              <div className="grid grid-cols-2 gap-3">
                {TRIAL_OPTIONS.map((option) => {
                  const selected = form.trialFeedback === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setField('trialFeedback', option)}
                      aria-pressed={selected}
                      className={`flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border px-2 sm:px-4 py-3.5 min-h-[52px] text-sm sm:text-[15px] font-semibold whitespace-nowrap transition ${
                        selected
                          ? 'border-[#176BC4] bg-blue-50 text-[#0E2145] ring-4 ring-blue-100'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.trialFeedback && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.trialFeedback}</p>}
            </div>
            <div data-field-error={!!errors.heardFrom}>
              <span className={labelClass}>
                <span className="inline-flex items-center gap-1"><Megaphone className="h-4 w-4 text-[#176BC4]" /> How did you hear about us? *</span>
              </span>
              <div className="flex flex-wrap gap-3">
                {HEARD_FROM_OPTIONS.map((option) => {
                  const selected = form.heardFrom === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setField('heardFrom', option)}
                      aria-pressed={selected}
                      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 min-h-[48px] flex-1 min-w-[calc(50%-6px)] sm:flex-none sm:min-w-0 text-[15px] font-semibold whitespace-nowrap transition ${
                        selected
                          ? 'border-[#176BC4] bg-blue-50 text-[#0E2145] ring-4 ring-blue-100'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.heardFrom && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.heardFrom}</p>}
            </div>
          </section>

          {/* 5. Monthly Fee */}
          <section>
            <div className="rounded-2xl bg-[#0E2145] px-6 py-6 text-center text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">Monthly Tuition Fee</p>
              <p className="mt-1 text-4xl font-extrabold">$60 <span className="text-lg font-semibold">USD / month</span></p>
            </div>
          </section>

          {/* 6. Payment Method & Details */}
          <section>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <Landmark className="h-5 w-5 text-[#176BC4]" /> Payment Details
            </h2>
            <div className="mb-5" data-field-error={!!errors.paymentMethod}>
              <span className={labelClass}>How will you pay? *</span>
              <div className="grid grid-cols-2 gap-3">
                {(['Bank Transfer', 'PayPal'] as const).map((method) => {
                  const selected = form.paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setField('paymentMethod', method)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-2 sm:px-4 py-3.5 min-h-[52px] text-sm sm:text-[15px] font-semibold whitespace-nowrap transition ${
                        selected
                          ? 'border-[#176BC4] bg-blue-50 text-[#0E2145] ring-4 ring-blue-100'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
              {errors.paymentMethod && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.paymentMethod}</p>}
            </div>

            {form.paymentMethod === 'PayPal' ? (
              <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-emerald-50 p-5 sm:p-6">
                <dl className="space-y-3 text-sm sm:text-[15px]">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">PayPal</dt>
                    <dd className="font-bold text-[#0E2145]">
                      <a href={PAYPAL.link} target="_blank" rel="noopener noreferrer" className="text-[#176BC4] underline break-all">
                        {PAYPAL.display}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">Name</dt>
                    <dd className="font-bold text-[#0E2145]">{PAYPAL.name}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">Monthly Fee</dt>
                    <dd className="font-bold text-[#0E2145]">{MONTHLY_FEE}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={PAYPAL.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#176BC4] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#12579e]"
                  >
                    Pay with PayPal
                  </a>
                  <button
                    type="button"
                    onClick={() => copyPaymentDetails('paypal')}
                    className="flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#176BC4] bg-white px-5 py-3 text-sm font-bold text-[#176BC4] shadow-sm transition hover:bg-blue-50"
                  >
                    {copied === 'paypal' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied === 'paypal' ? 'Copied!' : 'Copy PayPal Details'}
                  </button>
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  Please send the monthly fee via PayPal and upload your payment
                  receipt below. Our team will review your application and confirm
                  your admission shortly, InshaAllah.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-emerald-50 p-5 sm:p-6">
                <dl className="space-y-3 text-sm sm:text-[15px]">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">Bank Name</dt>
                    <dd className="font-bold text-[#0E2145]">{BANK.name}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">Account Title</dt>
                    <dd className="font-bold text-[#0E2145]">{BANK.title}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">IBAN</dt>
                    <dd className="font-bold text-[#0E2145] text-[13px] sm:text-[15px] tracking-wide break-all min-w-0">{BANK.iban}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-semibold text-slate-500">Mobile Number</dt>
                    <dd className="font-bold text-[#0E2145] tracking-wide">{BANK.mobile}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => copyPaymentDetails('bank')}
                  className="mt-5 flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#176BC4] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#12579e]"
                >
                  {copied === 'bank' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied === 'bank' ? 'Copied!' : 'Copy Bank Details'}
                </button>
                <p className="mt-4 text-sm text-slate-600">
                  Please transfer the monthly fee to the account above and upload your
                  payment receipt below. Our team will review your application and
                  confirm your admission shortly, InshaAllah.
                </p>
              </div>
            )}
          </section>

          {/* 7. Payment Confirmation */}
          <section>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <ShieldCheck className="h-5 w-5 text-[#176BC4]" /> Payment Confirmation
            </h2>
            <div data-field-error={!!errors.paymentStatus}>
              <span className={labelClass}>Payment Status *</span>
              <div className="grid grid-cols-2 gap-3">
                {(['Paid', 'Not Paid Yet'] as const).map((status) => {
                  const selected = form.paymentStatus === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setField('paymentStatus', status)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-2 sm:px-4 py-3.5 min-h-[52px] text-sm sm:text-[15px] font-semibold transition ${
                        selected
                          ? status === 'Paid'
                            ? 'border-[#0A9A63] bg-emerald-50 text-[#086A47] ring-4 ring-emerald-100'
                            : 'border-amber-500 bg-amber-50 text-amber-800 ring-4 ring-amber-100'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
              {errors.paymentStatus && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.paymentStatus}</p>}
            </div>

            <div className="mt-6" data-field-error={!!errors.receipt}>
              <span className={labelClass}>
                Payment Screenshot Upload {form.paymentStatus === 'Paid' ? '*' : '(if paid)'}
              </span>
              <input
                ref={fileInputRef}
                id="receipt"
                type="file"
                accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                className="hidden"
                onChange={handleReceiptChange}
              />
              {receipt ? (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3.5">
                  <FileImage className="h-6 w-6 text-[#0A9A63] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#0E2145]">{receipt.name}</p>
                    <p className="text-xs text-emerald-700">
                      Ready to upload · {(receipt.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove receipt"
                    onClick={() => {
                      setReceipt(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="rounded-full p-2.5 -m-1 shrink-0 text-slate-500 hover:bg-white hover:text-red-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="receipt"
                  className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
                    errors.receipt
                      ? 'border-red-400 bg-red-50'
                      : 'border-slate-300 bg-slate-50 hover:border-[#176BC4] hover:bg-blue-50'
                  }`}
                >
                  <UploadCloud className="h-9 w-9 text-[#176BC4]" />
                  <span className="text-[15px] font-semibold text-[#0E2145]">
                    Tap to upload payment receipt
                  </span>
                  <span className="text-[13px] text-slate-500">JPG, JPEG or PNG · Maximum 5 MB · One file</span>
                </label>
              )}
              {errors.receipt && <p className={errorClass}><AlertCircle className="h-4 w-4" />{errors.receipt}</p>}
            </div>
          </section>

          {submitError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-medium text-red-700">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{submitError}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0A9A63] px-4 sm:px-6 py-4 min-h-[56px] text-base sm:text-lg font-bold whitespace-nowrap text-white shadow-lg shadow-emerald-200 transition hover:bg-[#086A47] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {submitPhase === 'uploading' ? 'Uploading receipt…' : 'Submitting…'}
              </>
            ) : (
              <>
                <Users className="h-5 w-5" /> Submit Admission Application
              </>
            )}
          </button>
          <p className="text-center text-[13px] text-slate-500">
            Your information is kept private and used only for admission and class scheduling.
          </p>
        </form>
      </div>
    </div>
  );
};
