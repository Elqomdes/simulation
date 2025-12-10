export type QuestionType = 
  | 'likert5' 
  | 'likert3' 
  | 'binary' 
  | 'multicategory';

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  categories?: string[]; // Çok kategorili maddeler için
}

export interface SimulationConfig {
  sampleSize: number;
  missingDataRate: number;
  seed?: number;
  useEmpiricalDistribution: boolean;
}

export interface EmpiricalDistribution {
  questionId: string;
  probabilities: number[];
  categories: string[];
}

export interface GeneratedData {
  [questionId: string]: string | number | null;
}

