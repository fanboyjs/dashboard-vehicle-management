export type ComponentStatus = 'Good' | 'Due Soon' | 'Maintenance Required';
export type OverallStatus = 'Healthy' | 'Warning' | 'Critical';

export interface VehicleComponent {
  name: string;
  status: ComponentStatus;
  lastService: string;
  nextService: string;
}

export interface ServiceRecord {
  id: string;
  date: string;
  service: string;
  mileage: string;
  workshop: string;
  cost: number;
  status: 'Completed' | 'Pending';
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  plate: string;
  year: number;
  mileage: number;
  status: OverallStatus;
  lastServiceDate: string;
  nextServiceDate: string;
  taxExpiration: string;
  components: VehicleComponent[];
  recentServices: ServiceRecord[];
}

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    brand: 'Honda',
    model: 'Vario 160',
    plate: 'AG 1234 XX',
    year: 2023,
    mileage: 24580,
    status: 'Healthy',
    lastServiceDate: '2026-07-15',
    nextServiceDate: '2026-08-27',
    taxExpiration: '2027-03-12',
    components: [
      { name: 'Engine Oil', status: 'Good', lastService: '24,120 KM', nextService: '26,120 KM' },
      { name: 'Brake Pads', status: 'Good', lastService: '20,000 KM', nextService: '30,000 KM' },
      { name: 'Tires', status: 'Due Soon', lastService: '10,000 KM', nextService: '25,000 KM' },
      { name: 'Battery', status: 'Good', lastService: '15,000 KM', nextService: '35,000 KM' },
      { name: 'Air Filter', status: 'Good', lastService: '20,000 KM', nextService: '30,000 KM' },
      { name: 'Spark Plug', status: 'Good', lastService: '15,000 KM', nextService: '25,000 KM' },
      { name: 'CVT Belt', status: 'Maintenance Required', lastService: '0 KM', nextService: '24,000 KM' },
      { name: 'Coolant', status: 'Good', lastService: '12,000 KM', nextService: '36,000 KM' },
    ],
    recentServices: [
      { id: 's1', date: '2026-07-15', service: 'Routine Service', mileage: '24,120 KM', workshop: 'AHASS Central', cost: 230000, status: 'Completed' },
      { id: 's2', date: '2026-04-10', service: 'Oil & Filter Change', mileage: '22,050 KM', workshop: 'AHASS Central', cost: 150000, status: 'Completed' },
    ]
  },
  {
    id: 'v2',
    brand: 'Honda',
    model: 'Beat',
    plate: 'B 4321 YY',
    year: 2021,
    mileage: 18500,
    status: 'Warning',
    lastServiceDate: '2026-05-10',
    nextServiceDate: '2026-08-10',
    taxExpiration: '2026-09-01',
    components: [
      { name: 'Engine Oil', status: 'Maintenance Required', lastService: '16,000 KM', nextService: '18,000 KM' },
      { name: 'Brake Pads', status: 'Good', lastService: '15,000 KM', nextService: '25,000 KM' },
      { name: 'Tires', status: 'Good', lastService: '12,000 KM', nextService: '27,000 KM' },
    ],
    recentServices: [
      { id: 's3', date: '2026-05-10', service: 'Oil Change', mileage: '16,000 KM', workshop: 'Motor Jaya', cost: 80000, status: 'Completed' },
    ]
  },
  {
    id: 'v3',
    brand: 'Yamaha',
    model: 'NMAX 155',
    plate: 'D 9876 ZZ',
    year: 2024,
    mileage: 5200,
    status: 'Healthy',
    lastServiceDate: '2026-06-20',
    nextServiceDate: '2026-09-20',
    taxExpiration: '2027-02-15',
    components: [
      { name: 'Engine Oil', status: 'Good', lastService: '4,000 KM', nextService: '7,000 KM' },
      { name: 'Brake Pads', status: 'Good', lastService: '0 KM', nextService: '15,000 KM' },
    ],
    recentServices: [
      { id: 's4', date: '2026-06-20', service: 'Free Service 2', mileage: '4,000 KM', workshop: 'Yamaha Dealer', cost: 0, status: 'Completed' },
    ]
  }
];

export const mockMaintenanceChartData = [
  { name: 'Jan', total: 150000, parts: 50000, labor: 100000 },
  { name: 'Feb', total: 0, parts: 0, labor: 0 },
  { name: 'Mar', total: 320000, parts: 200000, labor: 120000 },
  { name: 'Apr', total: 150000, parts: 100000, labor: 50000 },
  { name: 'May', total: 80000, parts: 60000, labor: 20000 },
  { name: 'Jun', total: 0, parts: 0, labor: 0 },
  { name: 'Jul', total: 230000, parts: 130000, labor: 100000 },
];

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive';
  role: 'Admin' | 'User';
  joinDate: string;
}

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Rio de Janeiro',
    email: 'rio@example.com',
    phone: '+62 812-3456-7890',
    status: 'Active',
    role: 'User',
    joinDate: '2025-01-15'
  },
  {
    id: 'u2',
    name: 'Admin System',
    email: 'admin@motosync.com',
    phone: '+62 800-0000-0000',
    status: 'Active',
    role: 'Admin',
    joinDate: '2025-01-01'
  },
  {
    id: 'u3',
    name: 'Budi Santoso',
    email: 'budi.s@example.com',
    phone: '+62 813-9876-5432',
    status: 'Inactive',
    role: 'User',
    joinDate: '2026-03-22'
  }
];
