export interface Service {
  id: string;
  name: string;
  price: number;
  description: string;
  iconName: 'Scissors' | 'Sparkles' | 'Thermometer' | 'UserCheck' | 'Baby' | 'Palette';
}

export interface BookingData {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  time: string;
  message?: string;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  email?: string;
  serviceId?: string;
  date?: string;
  time?: string;
}
