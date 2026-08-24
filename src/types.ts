export type SquadId = 'Mist-Squad' | 'SHADOW' | 'WATERFALL' | 'FORECAST';

export interface SquadMetrics {
  tasksCompleted: number;
  activeAgents: number;
  threatsDetected?: number;
  threatsNeutralized?: number;
  monitoringCoverage?: number; // 0-100%
  strategiesDeveloped?: number;
  marketAnalysisCount?: number;
  forecastAccuracy?: number; // 0-100%
  dataGapsIdentified?: number;
}

export interface Squad {
  id: SquadId;
  name: string;
  russianName: string;
  leader: string;
  leaderRole: string;
  status: 'active' | 'forming' | 'standby' | 'alert';
  description: string;
  missionObjective: string;
  agents: string[]; // Agent IDs
  metrics: SquadMetrics;
  color: string;
  emblem: string;
}

export interface AgentMemoryStats {
  redisSession: string; // e.g. "active (TTL: 3600s)"
  firestoreWorking: string; // e.g. "12 documents locked"
  chromaVector: string; // e.g. "2,048 embeddings indexed"
}

export interface AgentPerformance {
  efficiency: number; // 0-100%
  responseTimeMs: number;
  tasksSolved: number;
  neuralLoad: number; // 0-100%
}

export interface Agent {
  id: string;
  name: string;
  callsign: string;
  squad: SquadId;
  role: string;
  status: 'active' | 'idle' | 'busy' | 'offline';
  skills: string[];
  experienceLevel: number;
  currentTaskId?: string;
  currentTask?: string;
  equipment?: string[];
  resources?: string[];
  performance: AgentPerformance;
  memory: AgentMemoryStats;
  avatar: string;
  bio: string;
}

export type NotificationType = 
  | 'task_assignment' 
  | 'threat_detected' 
  | 'squad_status' 
  | 'agent_status' 
  | 'skill_created' 
  | 'system';

export interface SystemNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  severity?: 'info' | 'warning' | 'critical' | 'success';
  squad?: SquadId;
  relatedId?: string;
  actionUrl?: string;
}

export type NotificationItem = SystemNotification;

export interface RagSkill {
  id: string;
  name: string;
  description: string;
  sourceHub: 'github' | 'huggingface' | 'internal';
  sourceRepo?: string;
  category: string;
  tags?: string[];
  targetSquads: SquadId[];
  adaptiveFeatures?: string[];
  gdiscSynced: boolean;
  gdiscPath?: string;
  securityVerified: boolean;
  createdAt?: string;
}

export interface HubItem {
  id: string;
  name: string;
  owner: string;
  stars: number;
  description: string;
  hub: 'github' | 'huggingface';
  tags: string[];
  pipelineTag?: string;
  adaptiveCapabilities: string[];
  isImported?: boolean;
}

export interface GoogleChatMessage {
  id: string;
  sender: 'user' | 'orchestrator' | 'agent';
  senderName: string;
  avatar?: string;
  content: string;
  text?: string;
  role?: string;
  timestamp: string;
  squad?: SquadId;
  isSkillDraft?: boolean;
  skillDraftData?: Partial<RagSkill>;
}

export interface AppGalleryItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  stars?: number;
  remixCount?: number;
  icon: string;
  tags?: string[];
  features?: string[];
  author?: string;
  version?: string;
  status?: string;
}

export type TaskStatus = 'pending' | 'in_progress' | 'review' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description: string;
  squad: SquadId;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string;
  assigneeName?: string;
  requiredSkills?: string[];
  dueDate: string;
  createdAt: string;
  completedAt?: string;
  executionLogs?: string[];
  routedModel?: string;
  outputArtifact?: string;
  tags?: string[];
}

export type ThreatSeverity = 'low' | 'medium' | 'high' | 'critical';
export type ThreatStatus = 'detected' | 'isolated' | 'investigating' | 'neutralized';

export interface Threat {
  id: string;
  title: string;
  vector: string;
  category?: string;
  squad: SquadId;
  severity: ThreatSeverity;
  status: ThreatStatus;
  timestamp: string;
  detectedAt: string;
  detectedBy: string;
  sourceIp?: string;
  responseTimeMs: number;
  details: string;
  description?: string;
  defenseAction?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  sourceIpOrAgent?: string;
  source?: string;
  action: string;
  signatureHash?: string;
  status?: 'verified' | 'blocked' | 'rate_limited' | 'quarantined';
  threatLevel?: 'SAFE' | 'WARNING' | 'CRITICAL';
  riskScore?: number; // 0-100
  modelUsed?: string;
  details?: string;
}

export type ModelRouteTarget = 
  | 'AntiGravity' 
  | 'Gemini 3.5' 
  | 'Gemini Pro Latest' 
  | 'Gemini Flash Latest' 
  | 'Gemma';

export interface ModelRouteDecision {
  targetModel: ModelRouteTarget;
  geminiModelId: string;
  reasoning: string;
  securityVerdict?: 'SAFE' | 'POTENTIAL_RISK' | 'NEUTRALIZED_INJECTION';
  riskScore: number;
  threatScore?: number;
  securityPassed?: boolean;
  riskDetails?: string;
}

export interface ModelExecutionResult {
  route: ModelRouteDecision;
  response: string;
  latencyMs: number;
  tokenCount?: number;
  timestamp: string;
  thinkingProcess?: string;
}
