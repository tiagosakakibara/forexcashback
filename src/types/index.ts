export interface Broker {
  id: string;
  name: string;
  logo?: string;
  cashback_rate: number;
  min_deposit: number;
  rating: number;
  regulation: string[];
  features: string[];
  link: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  broker_preference?: string;
  created_at: string;
}
