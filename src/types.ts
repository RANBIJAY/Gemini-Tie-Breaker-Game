export interface BrandProject {
  productDescription: string;
  detailedVisualSpecs: string;
  images: {
    billboard?: string;
    newspaper?: string;
    social?: string;
  };
}

export const AD_MEDIUMS = [
  { id: 'billboard', label: 'Billboard', aspect: '16:9' },
  { id: 'newspaper', label: 'Newspaper Ad', aspect: '3:4' },
  { id: 'social', label: 'Social Post', aspect: '1:1' }
] as const;
