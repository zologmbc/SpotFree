
export interface Step {
  id: number;
  title: string;
  description: string;
  imagePrompt: string;
  imageUrl?: string;
  icon: string;
}

export interface ProductInfo {
  name: string;
  tagline: string;
  description: string;
  warnings: string[];
}
