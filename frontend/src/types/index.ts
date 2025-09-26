export interface DogRecord {
  id: number;
  image_path: string;
  is_stray: boolean;
  condition: 'healthy' | 'injured' | 'sick';
  breed: string;
  color: string;
  location_lat?: number;
  location_lng?: number;
  location_address?: string;
  confidence_score: number;
  created_at: string;
  notes?: string;
}

export interface ClassificationResult {
  is_stray: boolean;
  condition: 'healthy' | 'injured' | 'sick';
  breed: string;
  color: string;
  confidence: number;
}

export interface LocationData {
  lat: number;
  lng: number;
  address?: string;
}

export interface DashboardStats {
  total_dogs: number;
  stray_dogs: number;
  pet_dogs: number;
  condition_stats: Record<string, number>;
  breed_stats: Record<string, number>;
  recent_records: DogRecord[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  result?: T;
}

export interface UploadFormData {
  image: File;
  notes?: string;
  location?: LocationData;
}

export interface CorrectionData {
  is_stray: boolean;
  condition: 'healthy' | 'injured' | 'sick';
  breed: string;
  color: string;
}

export type DogCondition = 'healthy' | 'injured' | 'sick';
export type DogType = 'stray' | 'pet';

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    borderColor?: string[];
    borderWidth?: number;
  }[];
}
