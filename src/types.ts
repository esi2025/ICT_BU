export interface User {
  id: number;
  username: string;
  role: 'admin' | 'editor' | 'viewer';
}

export interface System {
  id: number;
  asset_code: string;
  it_code?: string;
  processor: string;
  processor_gen: string;
  motherboard_brand: string;
  motherboard_model: string;
  power: string;
  has_onboard_vga: boolean;
  onboard_vga?: string;
  full_name: string;
  personnel_code: string;
  position: string;
  unit: string;
  delivery_date: string;
  status: 'Active' | 'Repair' | 'Broken';
}

export interface Printer {
  id: number;
  asset_code: string;
  it_code?: string;
  device_type: string;
  brand: string;
  model: string;
  print_type: string;
  color: string;
  receiver: string;
  personnel_code: string;
  position: string;
  unit: string;
  delivery_date: string;
  status: 'Active' | 'Repair' | 'Broken';
}

export interface InventoryItem {
  id: number;
  category: string;
  name: string;
  spec: string;
  stock: number;
  min_stock: number;
  price: number;
}
