export type UserRole = 'USER' | 'ANALYTICS_VIEWER' | 'ADMIN'

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | 'UNKNOWN'

export type DietaryPreference = 'VEGETARIAN' | 'NON_VEGETARIAN' | 'VEGAN' | 'EGGETARIAN'

export interface ConsentSettings {
  coreServiceConsent: boolean
  coreServiceConsentUpdatedAt: string
  secondaryAnalyticsConsent: boolean
  secondaryAnalyticsConsentUpdatedAt: string
}

export interface NotificationPreferences {
  reportReadyAlerts: boolean
  followUpReminders: boolean
  educationalUpdates: boolean
}

export interface UserProfile {
  id: string
  fullName: string
  email: string
  role: UserRole
  dateOfBirth: string
  age: number
  bloodGroup: BloodGroup
  dietaryPreference: DietaryPreference
  language: 'en' | 'hi'
  notifications: NotificationPreferences
  consent: ConsentSettings
  avatarInitials: string
}

export interface AuthSession {
  user: UserProfile
  accessToken: string
  expiresAt: string
}

export type ReportCategory =
  | 'CBC'
  | 'LIPID_PROFILE'
  | 'BLOOD_GLUCOSE'
  | 'LIVER_FUNCTION'
  | 'KIDNEY_FUNCTION'
  | 'IRON_STUDIES'
  | 'THYROID_PROFILE'

export type ProcessingStatus =
  | 'UPLOADED'
  | 'VALIDATING'
  | 'EXTRACTING'
  | 'ANALYZED'
  | 'FAILED'

export type BiomarkerStatus = 'LOW' | 'NORMAL' | 'HIGH'

export interface Biomarker {
  id: string
  code: string
  name: string
  value: number
  unit: string
  labRangeMin: number
  labRangeMax: number
  labRangeText: string
  status: BiomarkerStatus
  explanation: string
  relatedParameters: string[]
  followUpNote: string
}

export interface BloodReport {
  id: string
  name: string
  category: ReportCategory
  reportDate: string
  uploadedAt: string
  fileName: string
  fileSizeBytes: number
  labName?: string
  labReferenceId?: string
  processingStatus: ProcessingStatus
  summary: string
  clinicalAttentionNote: string
  biomarkers: Biomarker[]
  isDemoData: boolean
}

export interface ActivityItem {
  id: string
  title: string
  description: string
  timestamp: string
  type: 'REPORT_UPLOAD' | 'ANALYSIS_COMPLETE' | 'AI_QUERY' | 'CONSENT_UPDATE'
  reportId?: string
}

export interface ChatCitation {
  id: string
  title: string
  source: string
  section: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  reportId?: string
  reportName?: string
  citations?: ChatCitation[]
  isMockResponse?: boolean
}

export type NutrientCategoryId =
  | 'IRON'
  | 'VITAMIN_B12'
  | 'FOLATE'
  | 'VITAMIN_C'
  | 'HEART_HEALTHY'
  | 'GLUCOSE_CONSCIOUS'

export interface FoodItem {
  id: string
  name: string
  category: NutrientCategoryId
  dietType: 'VEGETARIAN' | 'NON_VEGETARIAN'
  servingSize: string
  keyNutrients: string
  relevantParameters: string[]
  pairingTip: string
  description: string
}

export interface IndianMealSuggestion {
  id: string
  mealTime: 'Breakfast' | 'Lunch' | 'Evening Snack' | 'Dinner'
  title: string
  dietType: 'VEGETARIAN' | 'NON_VEGETARIAN'
  focusNutrients: string[]
  components: string
  absorptionNote: string
}

export interface EducationalFAQ {
  id: string
  question: string
  answer: string
}

export interface BloodCompatibilityProfile {
  group: Exclude<BloodGroup, 'UNKNOWN'>
  antigenSummary: string
  rbcCanDonateTo: Exclude<BloodGroup, 'UNKNOWN'>[]
  rbcCanReceiveFrom: Exclude<BloodGroup, 'UNKNOWN'>[]
  plasmaCanDonateTo: Exclude<BloodGroup, 'UNKNOWN'>[]
  plasmaCanReceiveFrom: Exclude<BloodGroup, 'UNKNOWN'>[]
  plateletNote: string
}

export interface DonationScreeningQuestion {
  id: string
  question: string
  guidance: string
  expectedAnswerForInitialCheck: 'YES' | 'NO'
}

export interface BiomarkerDistribution {
  parameterCode: string
  parameterName: string
  unit: string
  totalReportsDenominator: number
  belowRangeCount: number
  withinRangeCount: number
  aboveRangeCount: number
  histogramBuckets: {
    rangeLabel: string
    count: number
  }[]
}

export interface MonthlyAnalyticsPoint {
  month: string
  eligibleReports: number
  uniqueConsentedUsers: number
  withinRangeRatePct: number
  outsideRangeRatePct: number
}

export interface AgeGroupAnalyticsRow {
  ageBand: string
  uniqueUsers: number
  eligibleReports: number
  withinLabRangeCount: number
  outsideLabRangeCount: number
  suppressedForPrivacy: boolean
}

export interface PopulationInsightsData {
  generatedAt: string
  isDemoAnalytics: boolean
  minimumGroupSizeThreshold: number
  totalConsentedUsers: number
  totalEligibleReports: number
  reportsWithUsableData: number
  overallWithinRangeCount: number
  overallOutsideRangeCount: number
  distributions: BiomarkerDistribution[]
  monthlyTrends: MonthlyAnalyticsPoint[]
  ageGroupBreakdown: AgeGroupAnalyticsRow[]
  aiSummaries: {
    id: string
    title: string
    observation: string
    denominatorNote: string
  }[]
}

export interface ApiError {
  status: number
  message: string
  code?: string
}
