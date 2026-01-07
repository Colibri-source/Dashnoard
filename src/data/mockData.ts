// Mock data types and initial data for Assistio

export type Channel = 'whatsapp' | 'instagram' | 'facebook' | 'email' | 'website';
export type ThreadStatus = 'new' | 'open' | 'pending' | 'closed';
export type LeadStatus = 'new' | 'qualified' | 'won' | 'lost';
export type DeliveryStatus = 'queued' | 'sent' | 'failed';
export type MessageDirection = 'inbound' | 'outbound';

export interface Contact {
  id: string;
  tenantId: string;
  name: string;
  phone?: string;
  email?: string;
  igHandle?: string;
  fbHandle?: string;
  sourceChannel: Channel;
  leadStatus: LeadStatus;
  tags: string[];
  lastActivityAt: Date;
  createdAt: Date;
  avatarUrl?: string;
}

export interface Message {
  id: string;
  tenantId: string;
  threadId: string;
  direction: MessageDirection;
  channel: Channel;
  body: string;
  sentByUserId?: string;
  deliveryStatus: DeliveryStatus;
  externalMessageId?: string;
  createdAt: Date;
}

export interface ConversationThread {
  id: string;
  tenantId: string;
  contactId: string;
  channel: Channel;
  status: ThreadStatus;
  assigneeUserId?: string;
  lastMessageAt: Date;
  createdAt: Date;
  unreadCount: number;
  contact?: Contact;
  messages?: Message[];
  lastMessage?: Message;
}

export interface KnowledgeItem {
  id: string;
  tenantId: string;
  type: 'faq' | 'quickreply';
  category: string;
  question: string;
  answer: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TenantSettings {
  id: string;
  tenantId: string;
  businessHours: {
    [key: string]: { open: string; close: string; enabled: boolean };
  };
  afterHoursEnabled: boolean;
  afterHoursText: string;
  autoReplyMode: 'off' | 'faqs' | 'faqs_leadcapture';
  escalationKeywords: string[];
  tone: {
    voice: 'formal' | 'friendly';
    doNotSay: string[];
    requiredQuestions: string[];
  };
}

export interface ChannelConnection {
  id: string;
  tenantId: string;
  channel: Channel;
  status: 'connected' | 'disconnected' | 'pending';
  externalIds: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardMetrics {
  inboundMessages: number;
  outboundMessages: number;
  newConversations: number;
  openConversations: number;
  avgFirstResponseTime: number; // in minutes
  medianFirstResponseTime: number;
  channelBreakdown: Record<Channel, { inbound: number; outbound: number }>;
}

// Mock contacts
export const mockContacts: Contact[] = [
  {
    id: 'contact-1',
    tenantId: 'tenant-1',
    name: 'Emily Rodriguez',
    phone: '+1 (555) 123-4567',
    email: 'emily.rodriguez@email.com',
    sourceChannel: 'whatsapp',
    leadStatus: 'qualified',
    tags: ['VIP', 'Enterprise'],
    lastActivityAt: new Date(Date.now() - 1000 * 60 * 15),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
  },
  {
    id: 'contact-2',
    tenantId: 'tenant-1',
    name: 'James Wilson',
    phone: '+1 (555) 234-5678',
    igHandle: '@jameswilson',
    sourceChannel: 'instagram',
    leadStatus: 'new',
    tags: ['Influencer'],
    lastActivityAt: new Date(Date.now() - 1000 * 60 * 45),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
  },
  {
    id: 'contact-3',
    tenantId: 'tenant-1',
    name: 'Sophie Chen',
    email: 'sophie.chen@company.com',
    fbHandle: 'sophie.chen.123',
    sourceChannel: 'facebook',
    leadStatus: 'won',
    tags: ['Returning Customer'],
    lastActivityAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90),
  },
  {
    id: 'contact-4',
    tenantId: 'tenant-1',
    name: 'Alex Thompson',
    email: 'alex.t@startup.io',
    sourceChannel: 'email',
    leadStatus: 'qualified',
    tags: ['Startup', 'Tech'],
    lastActivityAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
  },
  {
    id: 'contact-5',
    tenantId: 'tenant-1',
    name: 'Maria Garcia',
    phone: '+1 (555) 345-6789',
    sourceChannel: 'website',
    leadStatus: 'new',
    tags: [],
    lastActivityAt: new Date(Date.now() - 1000 * 60 * 30),
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
  },
];

// Mock messages
export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    tenantId: 'tenant-1',
    threadId: 'thread-1',
    direction: 'inbound',
    channel: 'whatsapp',
    body: "Hi! I'm interested in your enterprise plan. Can you tell me more about the pricing?",
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 20),
  },
  {
    id: 'msg-2',
    tenantId: 'tenant-1',
    threadId: 'thread-1',
    direction: 'outbound',
    channel: 'whatsapp',
    body: "Hello Emily! Thanks for reaching out. Our enterprise plan starts at $299/month and includes unlimited messages, priority support, and custom integrations. Would you like to schedule a demo?",
    sentByUserId: 'user-1',
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 18),
  },
  {
    id: 'msg-3',
    tenantId: 'tenant-1',
    threadId: 'thread-1',
    direction: 'inbound',
    channel: 'whatsapp',
    body: "Yes, that would be great! I'm available tomorrow afternoon.",
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: 'msg-4',
    tenantId: 'tenant-1',
    threadId: 'thread-2',
    direction: 'inbound',
    channel: 'instagram',
    body: "Love your products! Do you ship internationally? 🌍",
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: 'msg-5',
    tenantId: 'tenant-1',
    threadId: 'thread-3',
    direction: 'inbound',
    channel: 'facebook',
    body: "Quick question about my order #12345 - when will it arrive?",
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: 'msg-6',
    tenantId: 'tenant-1',
    threadId: 'thread-3',
    direction: 'outbound',
    channel: 'facebook',
    body: "Hi Sophie! Your order is on its way and should arrive by Friday. Here's your tracking link: [link]",
    sentByUserId: 'user-2',
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
  },
  {
    id: 'msg-7',
    tenantId: 'tenant-1',
    threadId: 'thread-4',
    direction: 'inbound',
    channel: 'email',
    body: "Hi team,\n\nWe're evaluating messaging platforms for our startup and came across Assistio. Could you share some case studies from similar tech companies?\n\nBest,\nAlex",
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: 'msg-8',
    tenantId: 'tenant-1',
    threadId: 'thread-5',
    direction: 'inbound',
    channel: 'website',
    body: "Hello, I just found your website and I'm curious about getting started. What do I need to do?",
    deliveryStatus: 'sent',
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
];

// Mock threads
export const mockThreads: ConversationThread[] = [
  {
    id: 'thread-1',
    tenantId: 'tenant-1',
    contactId: 'contact-1',
    channel: 'whatsapp',
    status: 'open',
    assigneeUserId: 'user-1',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 15),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    unreadCount: 1,
  },
  {
    id: 'thread-2',
    tenantId: 'tenant-1',
    contactId: 'contact-2',
    channel: 'instagram',
    status: 'new',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 45),
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
    unreadCount: 1,
  },
  {
    id: 'thread-3',
    tenantId: 'tenant-1',
    contactId: 'contact-3',
    channel: 'facebook',
    status: 'pending',
    assigneeUserId: 'user-2',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    unreadCount: 0,
  },
  {
    id: 'thread-4',
    tenantId: 'tenant-1',
    contactId: 'contact-4',
    channel: 'email',
    status: 'new',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    unreadCount: 1,
  },
  {
    id: 'thread-5',
    tenantId: 'tenant-1',
    contactId: 'contact-5',
    channel: 'website',
    status: 'new',
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 30),
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 1,
  },
];

// Mock knowledge base
export const mockKnowledgeItems: KnowledgeItem[] = [
  {
    id: 'kb-1',
    tenantId: 'tenant-1',
    type: 'faq',
    category: 'Pricing',
    question: 'What are your pricing plans?',
    answer: 'We offer three plans: Starter ($49/mo), Professional ($149/mo), and Enterprise ($299/mo). Each plan includes different message limits and features.',
    active: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
  },
  {
    id: 'kb-2',
    tenantId: 'tenant-1',
    type: 'faq',
    category: 'Shipping',
    question: 'Do you ship internationally?',
    answer: 'Yes! We ship to over 50 countries worldwide. International shipping typically takes 7-14 business days.',
    active: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45),
  },
  {
    id: 'kb-3',
    tenantId: 'tenant-1',
    type: 'quickreply',
    category: 'Greetings',
    question: 'greeting',
    answer: 'Hi there! 👋 Thanks for reaching out. How can I help you today?',
    active: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
  },
  {
    id: 'kb-4',
    tenantId: 'tenant-1',
    type: 'quickreply',
    category: 'Support',
    question: 'transfer_human',
    answer: "I understand you'd like to speak with someone directly. Let me connect you with a team member right away!",
    active: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
  },
];

// Mock settings
export const mockTenantSettings: TenantSettings = {
  id: 'settings-1',
  tenantId: 'tenant-1',
  businessHours: {
    monday: { open: '09:00', close: '18:00', enabled: true },
    tuesday: { open: '09:00', close: '18:00', enabled: true },
    wednesday: { open: '09:00', close: '18:00', enabled: true },
    thursday: { open: '09:00', close: '18:00', enabled: true },
    friday: { open: '09:00', close: '18:00', enabled: true },
    saturday: { open: '10:00', close: '14:00', enabled: false },
    sunday: { open: '00:00', close: '00:00', enabled: false },
  },
  afterHoursEnabled: true,
  afterHoursText: "Thanks for reaching out! We're currently outside business hours but will get back to you first thing tomorrow morning.",
  autoReplyMode: 'faqs',
  escalationKeywords: ['human', 'agent', 'refund', 'cancel', 'urgent', 'help'],
  tone: {
    voice: 'friendly',
    doNotSay: ['unfortunately', 'I cannot', 'that\'s not possible'],
    requiredQuestions: ['How can I help you today?', 'Is there anything else you need?'],
  },
};

// Mock channel connections
export const mockChannelConnections: ChannelConnection[] = [
  {
    id: 'conn-1',
    tenantId: 'tenant-1',
    channel: 'whatsapp',
    status: 'connected',
    externalIds: { phoneNumber: '+1 (555) 000-1234', businessId: 'wa-123' },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: 'conn-2',
    tenantId: 'tenant-1',
    channel: 'instagram',
    status: 'connected',
    externalIds: { handle: '@acmecorp', pageId: 'ig-456' },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: 'conn-3',
    tenantId: 'tenant-1',
    channel: 'facebook',
    status: 'connected',
    externalIds: { pageName: 'Acme Corp', pageId: 'fb-789' },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
  {
    id: 'conn-4',
    tenantId: 'tenant-1',
    channel: 'email',
    status: 'pending',
    externalIds: { email: 'support@acmecorp.com' },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
  },
  {
    id: 'conn-5',
    tenantId: 'tenant-1',
    channel: 'website',
    status: 'disconnected',
    externalIds: {},
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
  },
];

// Mock metrics
export const mockDashboardMetrics: DashboardMetrics = {
  inboundMessages: 247,
  outboundMessages: 189,
  newConversations: 34,
  openConversations: 18,
  avgFirstResponseTime: 12,
  medianFirstResponseTime: 8,
  channelBreakdown: {
    whatsapp: { inbound: 98, outbound: 76 },
    instagram: { inbound: 52, outbound: 38 },
    facebook: { inbound: 45, outbound: 35 },
    email: { inbound: 32, outbound: 28 },
    website: { inbound: 20, outbound: 12 },
  },
};

// Helper to enrich threads with contact data
export function getEnrichedThreads(): ConversationThread[] {
  return mockThreads.map((thread) => {
    const contact = mockContacts.find((c) => c.id === thread.contactId);
    const threadMessages = mockMessages.filter((m) => m.threadId === thread.id);
    const lastMessage = threadMessages[threadMessages.length - 1];
    return {
      ...thread,
      contact,
      messages: threadMessages,
      lastMessage,
    };
  });
}
