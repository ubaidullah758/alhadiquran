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
} from 'lucide-react';
import { supabaseClient } from '../services/supabase';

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

const CLASSES_PER_WEEK = '5 Days a Week';
const MONTHLY_FEE = '$60 USD per month';

const BANK = {
  name: 'Allied Bank Limited',
  title: 'Ubaid Ullah',
  iban: 'PK60ABPA0010053150040012',
};

const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png'];
const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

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
  preferredTiming: string;
  timeZone: string;
  paymentStatus: 'Paid' | 'Not Paid Yet' | '';
}

type FieldErrors = Partial<Record<keyof FormState | 'receipt', string>>;

const inputClass = (hasError?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0E2145] placeholder:text-slate-400 outline-none transition focus:ring-4 ${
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
    preferredTiming: '',
    timeZone: TIME_ZONES.find((z) => z.startsWith(detectedZone)) || '',
    paymentStatus: '',
  });
  const [receipt, setReceipt] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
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
    if (!form.preferredTiming.trim()) next.preferredTiming = 'Please enter your preferred class timing.';
    if (!form.timeZone) next.timeZone = 'Please select your time zone.';
    if (!form.paymentStatus) next.paymentStatus = 'Please select your payment status.';
    if (form.paymentStatus === 'Paid' && !receipt) {
      next.receipt = 'You selected "Paid" — please upload your payment receipt screenshot.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const copyBankDetails = async () => {
    const text =
      `Bank Name: ${BANK.name}\n` +
      `Account Title: ${BANK.title}\n` +
      `IBAN: ${BANK.iban}\n` +
      `Monthly Fee: ${MONTHLY_FEE} (${CLASSES_PER_WEEK})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setSubmitError('Copy failed on this device. Please copy the bank details manually.');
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

    if (!supabaseClient) {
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
      let receiptPath: string | null = null;
      if (receipt) {
        const ext = receipt.type === 'image/png' ? 'png' : 'jpg';
        const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabaseClient.storage
          .from('admission-receipts')
          .upload(path, receipt, { contentType: receipt.type, upsert: false });
        if (uploadError) {
          throw new Error(
            'Payment receipt upload failed. Please check the image (JPG/PNG, max 5 MB) and try again.'
          );
        }
        receiptPath = path;
      }

      // 2. Save the admission record.
      const { error: insertError } = await supabaseClient.from('admissions').insert({
        student_name: form.studentName.trim(),
        parent_name: form.parentName.trim(),
        age: Number(form.age),
        country: form.country.trim(),
        whatsapp: form.whatsapp.trim(),
        email: form.email.trim(),
        course: form.course,
        classes_per_week: CLASSES_PER_WEEK,
        preferred_timing: form.preferredTiming.trim(),
        time_zone: form.timeZone,
        monthly_fee: MONTHLY_FEE,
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
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#EAF3FB] via-white to-[#EAF7F0] py-16 px-4">
        <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-8 sm:p-12 text-center shadow-xl shadow-blue-100">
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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF3FB] via-white to-[#EAF7F0] py-10 sm:py-14 px-4 relative overflow-hidden">
      <div className="absolute top-10 right-10 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-blue-200 text-[#176BC4] text-xs font-extrabold uppercase tracking-wider mb-4 shadow-sm">
            <GraduationCap className="h-4 w-4" /> Admissions Open
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0E2145] leading-tight">
            Al Hadi Online Quran Academy
          </h1>
          <p className="mt-2 text-lg font-semibold text-[#176BC4]">Admission Form</p>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            1-on-1 live online Quran classes with certified tutors. Fill in the form
            below and our team will contact you to schedule your classes.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl shadow-blue-100/60 space-y-10"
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
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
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
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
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
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] font-medium transition ${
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
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <CalendarDays className="h-5 w-5 text-[#176BC4]" /> Class Schedule
            </h2>
            <div className="mb-5 flex items-center gap-3 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3">
              <CalendarDays className="h-5 w-5 text-[#176BC4] shrink-0" />
              <p className="text-[15px] text-[#0E2145]">
                Classes per week: <span className="font-bold">{CLASSES_PER_WEEK}</span>
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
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

          {/* 4. Monthly Fee */}
          <section>
            <div className="rounded-2xl bg-[#0E2145] px-6 py-6 text-center text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">Monthly Tuition Fee</p>
              <p className="mt-1 text-4xl font-extrabold">$60 <span className="text-lg font-semibold">USD / month</span></p>
              <p className="mt-1 text-blue-100">for {CLASSES_PER_WEEK.toLowerCase()}</p>
            </div>
          </section>

          {/* 5. Bank Payment Details */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
              <Landmark className="h-5 w-5 text-[#176BC4]" /> Bank Payment Details
            </h2>
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-emerald-50 p-6">
              <dl className="space-y-3 text-[15px]">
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
                  <dd className="font-bold text-[#0E2145] tracking-wide break-all">{BANK.iban}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={copyBankDetails}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#176BC4] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#12579e]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Bank Details'}
              </button>
              <p className="mt-4 text-sm text-slate-600">
                Please transfer the monthly fee to the account above and upload your
                payment receipt below. If you have not paid yet, you can still submit
                your admission application.
              </p>
            </div>
          </section>

          {/* 6. Payment Confirmation */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#0E2145] border-b border-slate-100 pb-3 mb-5">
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
                      className={`rounded-xl border px-4 py-3.5 text-[15px] font-semibold transition ${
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
                    className="rounded-full p-1.5 text-slate-500 hover:bg-white hover:text-red-600"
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
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0A9A63] px-6 py-4 text-lg font-bold text-white shadow-lg shadow-emerald-200 transition hover:bg-[#086A47] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" /> Submitting…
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
