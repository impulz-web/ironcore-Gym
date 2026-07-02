export interface TrainingProgram {
  id: string;
  name: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  certifications: string[];
  yearsExperience: number;
  image: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  billing: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface ClassScheduleItem {
  id: string;
  name: string;
  trainer: string;
  time: string;
  duration: string;
  level: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  program: string;
  result: string;
  testimonial: string;
  gender: 'male' | 'female';
  weightDiff?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
