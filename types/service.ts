export interface Service {
  id: string;
  name: string;
  description: string;
  icon?: string;
  whatsappMessage: string;
  isHighlighted: boolean;
  order: number;
}
