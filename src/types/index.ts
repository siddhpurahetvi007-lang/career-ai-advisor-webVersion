export interface Company {
  id: string;
  name: string;
  description: string;
  url?: string;
}

export interface Hackathon {
  id: string;
  name: string;
  description: string;
  url?: string;
}

export interface Competition {
  id: string;
  name: string;
  description: string;
  url?: string;
}

export interface RoadmapLink {
  id: string;
  title: string;
  url: string;
}

export interface Career {
  id: string;
  title: string;
  shortDescription: string;
  skills: string[];
  companies: Company[];
  hackathons: Hackathon[];
  competitions: Competition[];
  roadmaps: RoadmapLink[];
}

export interface CareerInsights {
  overview: string;
  gettingStarted: string;
  skillBuilding: string;
  advancedGrowth: string;
  interviewTips: string;
}

export interface CareerMatchResult {
  id: string;
  career: Career;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export interface ProjectIdea {
  id: string;
  title: string;
  summary: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  skills: string[];
}

export interface QuizOption {
  id: string;
  title: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface QuizResult {
  id: string;
  careerId: string;
  score: number;
}

export interface PlanTask {
  id: string;
  title: string;
  isDone: boolean;
}

export interface PlanWeek {
  id: string;
  weekIndex: number;
  focus: string;
  tasks: PlanTask[];
}

export interface LearningPlan {
  id: string;
  careerId: string;
  title: string;
  startDate: string; // ISO string
  weeklyHours: number;
  weeks: PlanWeek[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface EngineeringField {
  id: string;
  name: string;
  overview: string;
  coreSubjects: string[];
  technicalSkills: string[];
  programmingLanguages: string[];
  toolsAndSoftware: string[];
  careerRoles: string[];
  salaryIndia: string;
  salaryGlobal: string;
  topCompaniesIndia: string[];
  topCompaniesGlobal: string[];
  futureScope: string;
  certifications: string[];
  higherStudyOptions: string;
  startupOpportunities: string;
  governmentJobs: string;
  difficultyLevel: string;
}

export interface UserPersistedState {
  favorites: string[]; // career IDs
  notesByCareerId: Record<string, string>;
  completedChecklistItemIds: string[];
  plans: LearningPlan[];
  lastAnalysisAt?: string;
  lastUserSkillInput?: string;
}
