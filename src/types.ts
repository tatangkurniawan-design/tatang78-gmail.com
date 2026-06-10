export interface Satellite {
  name: string;
  description: string;
}

export interface PlanetData {
  id: string;
  name: string;
  englishName: string;
  type: 'bintang' | 'terestrial' | 'raksasa_gas' | 'raksasa_es' | 'planet_katai';
  distanceFromSun: string; // juta km atau AU
  distanceValue: number; // For scaling orbits
  diameter: string; // km
  diameterValue: number; // For scaling size
  rotationPeriod: string; 
  revolutionPeriod: string;
  temperature: string; // °C
  gravity: string; // m/s^2
  satellitesCount: number;
  satellites: string[];
  funFact: string;
  description: string;
  // Visual Canvas properties
  color: string;
  accentColor: string;
  atmosphereColor?: string;
  hasRings?: boolean;
  ringColor?: string;
  surfaceTexture?: 'crater' | 'stripes' | 'gaseous' | 'smooth' | 'sun';
}

export interface Question {
  id: number;
  type: 'multiple_choice' | 'true_false' | 'fill_gap';
  questionText: string;
  options?: string[]; // for multiple_choice
  correctAnswer: string; // correct option index, "Benar"/"Salah", or simple text
  explanation: string;
  difficulty: 'mudah' | 'sedang' | 'sulit';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}
