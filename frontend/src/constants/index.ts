import type { ReportCategory } from '@/types'

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  AI_BASE_URL: import.meta.env.VITE_AI_API_BASE_URL || 'http://localhost:8000/api/v1',
  USE_MOCK_DATA: (import.meta.env.VITE_USE_MOCK_DATA ?? 'true') !== 'false',
} as const

export const STORAGE_KEYS = {
  AUTH_SESSION: 'bloodwise_auth_session',
  REPORTS: 'bloodwise_reports_store',
  CHAT_HISTORY: 'bloodwise_chat_history',
} as const

export const REPORT_CATEGORY_META: Record<
  ReportCategory,
  { label: string; shortLabel: string; description: string; supportedInDemo: boolean }
> = {
  CBC: {
    label: 'Complete Blood Count (CBC)',
    shortLabel: 'CBC',
    description: 'Red blood cells, hemoglobin, white blood cells, and platelets.',
    supportedInDemo: true,
  },
  LIPID_PROFILE: {
    label: 'Lipid Profile',
    shortLabel: 'Lipid Profile',
    description: 'Total cholesterol, LDL, HDL, and triglycerides.',
    supportedInDemo: false,
  },
  BLOOD_GLUCOSE: {
    label: 'Blood Glucose & HbA1c',
    shortLabel: 'Blood Glucose',
    description: 'Fasting plasma glucose, post-prandial glucose, and HbA1c.',
    supportedInDemo: false,
  },
  LIVER_FUNCTION: {
    label: 'Liver Function Test (LFT)',
    shortLabel: 'Liver Function',
    description: 'Bilirubin, SGOT/AST, SGPT/ALT, alkaline phosphatase, and albumin.',
    supportedInDemo: false,
  },
  KIDNEY_FUNCTION: {
    label: 'Kidney Function Test (KFT)',
    shortLabel: 'Kidney Function',
    description: 'Creatinine, blood urea nitrogen, uric acid, and electrolytes.',
    supportedInDemo: false,
  },
  IRON_STUDIES: {
    label: 'Iron Studies',
    shortLabel: 'Iron Studies',
    description: 'Serum iron, ferritin, TIBC, and transferrin saturation.',
    supportedInDemo: false,
  },
  THYROID_PROFILE: {
    label: 'Thyroid Profile',
    shortLabel: 'Thyroid Profile',
    description: 'TSH, Free T3, and Free T4 levels.',
    supportedInDemo: false,
  },
}

export const ACCEPTED_UPLOAD_TYPES = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
} as const

export const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

export const MEDICAL_DISCLAIMER_TEXT =
  'BloodWise provides educational explanations of laboratory terminology and reference ranges. It does not diagnose medical conditions, prescribe treatments, or replace consultation with a qualified physician.'
