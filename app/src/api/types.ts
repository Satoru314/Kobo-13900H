export type Status =
  | 'develop' | 'developing' | 'ci' | 'review' | 'reviewing' | 'fix' | 'fixing'
  | 'done' | 'unresolved' | 'error' | 'cancelled' | 'finished';
export type Mode = 'priority' | 'immediate' | 'off_peak';

export interface Task {
  id: number;
  project_id: number;
  title: string;
  description: string;
  status: Status;
  mode: Mode;
  enqueued_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskSummary extends Task {
  project: string;
  pr_url?: string;
  pr_number?: number;
  ci?: 'pending' | 'success' | 'failure';
}

export interface Project {
  id: number;
  dir: string;
}

export interface PullRequest {
  number: number;
  url: string;
  state: 'open' | 'merged' | 'closed';
}

export interface ReviewRound {
  round_no: number;
  result: 'approved' | 'changes_requested' | 'ci_failed';
  comments: string;
}

export interface TaskDetail {
  task: Task;
  project: Project;
  pull_request: PullRequest | null;
  review_rounds: ReviewRound[];
  sessions: Session[];
  last_error?: string;
}

export interface Session {
  role: 'dev' | 'review';
  ai: string;
  ai_label: string;
  provider: string;
  model: string;
  created_at: string;
}

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface AIModel {
  id: string;
  label: string;
  provider: string;
  model: string;
  off_peak: Record<Weekday, string[]>;
}

export interface AISetting {
  dev_ai: string;
  review_ai: string;
  separate_review: boolean;
  updated_at?: string;
}

export interface AIView {
  models: AIModel[];
  setting: AISetting;
}

export interface TaskEvent {
  id: number;
  type: string;
  payload: Record<string, unknown> | null;
  created_at: string;
}

export interface Candidate {
  dir: string;
  registered: boolean;
  problem?: 'not_git' | 'not_github';
}
