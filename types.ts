export enum Role {
  STUDENT = 'Student',
  ADMIN = 'Admin',
}

export interface User {
  email: string;
  role: Role;
}

export interface Event {
  id: string;
  clubId: string;
  title: string;
  date: Date;
  description: string;
  photoUrl?: string;
  pdfUrl?: string;
  linkUrl?: string;
  registrationLink?: string;
}

export interface Club {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  description:string;
  gallery?: string[];
}

export enum NotificationType {
  RSVP_SUCCESS = 'rsvp-success',
  EVENT_REMINDER = 'event-reminder',
  NEW_ANNOUNCEMENT = 'new-announcement',
}

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  timestamp: Date;
  isRead: boolean;
  link?: string;
}

export interface ChatMessage {
  id: string;
  clubId: string;
  author: string; // For demo, the user's email prefix
  authorRole: Role;
  message: string;
  timestamp: Date;
  isPinned?: boolean;
}

export interface Review {
  id: string;
  eventId: string;
  author: string; // user's email prefix
  rating: number; // 1 to 5
  comment?: string;
  timestamp: Date;
}

export interface AnalyticsData {
  rsvpTrends: { month: string; rsvps: number }[];
  topEvents: { title: string; rsvps: number }[];
  attendanceRate: number;
  activeMembers: { name: string; rsvps: number }[];
}
