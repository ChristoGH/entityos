/**
 * Shared types for EntityOS.
 * These mirror the backend schemas and config structures.
 */

// --- Auth & Users ---

export interface User {
  uid: string;
  email: string;
  displayName: string;
  roles: Role[];
  teamIds: string[];
  status: 'active' | 'inactive' | 'pending';
  lastSeenAt?: string;
  createdAt: string;
}

export type Role = 'member' | 'manager' | 'maintainer' | 'superUser';

// --- Teams ---

export interface Team {
  id: string;
  name: string;
  description: string;
  managerIds: string[];
  memberCount: number;
}

// --- Documents ---

export type DocumentStatus =
  | 'uploaded'
  | 'classified'
  | 'chunked'
  | 'embedded'
  | 'indexed'
  | 'published';

export interface Document {
  id: string;
  title: string;
  filename: string;
  storagePath: string;
  uploadedBy: string;
  teamId: string;
  classification: DocumentClassification | null;
  tags: string[];
  visibilityScope: Role[];
  status: DocumentStatus;
  version: number;
  supersedesDocumentId: string | null;
  requiresAcknowledgementFromRoles: Role[];
  briefings: Record<Role, DocumentBriefing>;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentClassification {
  documentType: string;
  confidence: number;
  suggestedTags: string[];
  suggestedVisibility: Role[];
  summary: string;
  requiresAcknowledgement: boolean;
  suggestedAcknowledgementRoles: Role[];
}

export interface DocumentBriefing {
  title: string;
  summary: string;
  actions: string[];
  keyDates: string[];
  affectsYou: boolean;
}

// --- Features (config-driven) ---

export type FeatureStatus = 'active' | 'teased' | 'coming_soon';

export interface FeatureConfig {
  status: FeatureStatus;
  label: string;
  description: string;
  teaseImage?: string;
  expectedPhase?: number;
}

export type FeaturesMap = Record<string, FeatureConfig>;

// --- Branding (config-driven) ---

export interface BrandingConfig {
  productName: string;
  shortName: string;
  logoPath: string;
  faviconPath: string;
  primaryTagline: string;
  secondaryTagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  neutralColor: string;
  supportEmail: string;
  contactPhone: string;
  websiteUrl: string;
  legalEntityName: string;
  privacyPolicyUrl: string;
  termsUrl: string;
}

// --- Messaging (Phase 3) ---

export interface Message {
  id: string;
  senderId: string;
  subject: string;
  body: string;
  audienceType: string;
  createdAt: string;
  read: boolean;
}

// --- Dashboard ---

export interface DashboardData {
  whatsNew: Document[];
  needsAttention: Document[];
  recentMessages: Message[];
  teamSummaries: TeamSummary[];
}

export interface TeamSummary {
  teamId: string;
  teamName: string;
  unacknowledgedPolicies: number;
  newDocumentsThisMonth: number;
  topSearchTopic: string;
}

// --- Navigation ---

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  feature?: string;        // maps to features.json key
  requiredRoles?: Role[];  // only show for these roles
}
