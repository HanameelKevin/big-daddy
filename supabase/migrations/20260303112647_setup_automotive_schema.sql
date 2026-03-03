BEGIN;

-- Create custom types
CREATE TYPE user_role AS ENUM ('customer', 'fleet_customer', 'mechanic', 'fuel_agent', 'branch_admin', 'system_admin');
CREATE TYPE service_type AS ENUM ('fuel_delivery', 'mechanic_dispatch', 'ev_battery_swap', 'retail_delivery', 'emergency_assistance');
CREATE TYPE order_status AS ENUM ('pending', 'assigned', 'in_transit', 'arrived', 'in_progress', 'completed', 'cancelled');
CREATE TYPE fuel_type AS ENUM ('petrol', 'diesel');
CREATE TYPE battery_health AS ENUM ('excellent', 'good', 'fair', 'poor', 'replace');

-- 1. Profiles Table (Extends Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  phone_number TEXT UNIQUE,
  role user_role DEFAULT 'customer',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Branches Table
CREATE TABLE branches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location_lat DOUBLE PRECISION NOT NULL,
  location_lng DOUBLE PRECISION NOT NULL,
  address TEXT,
  contact_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Agents Table (Mechanics/Fuel Delivery)
CREATE TABLE agents (
  id UUID REFERENCES profiles(id) ON DELETE CASCADE PRIMARY KEY,
  branch_id UUID REFERENCES branches(id),
  service_specialty service_type[],
  is_available BOOLEAN DEFAULT true,
  current_lat DOUBLE PRECISION,
  current_lng DOUBLE PRECISION,
  rating DECIMAL(3,2) DEFAULT 5.0,
  vehicle_details JSONB, -- { plate: 'KAA 123', type: 'bike' }
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Products Table (Retail)
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT, -- 'tyres', 'batteries', 'parts'
  price_cents INTEGER NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Inventory Table
CREATE TABLE inventory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  branch_id UUID REFERENCES branches(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(branch_id, product_id)
);

-- 6. EV Batteries Table
CREATE TABLE ev_batteries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  serial_number TEXT UNIQUE NOT NULL,
  model_compatibility TEXT[],
  capacity_kwh DECIMAL,
  health_status battery_health DEFAULT 'excellent',
  current_branch_id UUID REFERENCES branches(id),
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Orders Table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES profiles(id),
  agent_id UUID REFERENCES agents(id),
  branch_id UUID REFERENCES branches(id),
  service_type service_type NOT NULL,
  status order_status DEFAULT 'pending',
  
  -- Location Data
  delivery_lat DOUBLE PRECISION NOT NULL,
  delivery_lng DOUBLE PRECISION NOT NULL,
  delivery_address TEXT,
  
  -- Service Specific Data
  fuel_details JSONB, -- { type: 'petrol', quantity: 10 }
  mechanic_details JSONB, -- { issue: 'flat_tyre', vehicle: 'Toyota Vitz' }
  battery_details JSONB, -- { model: 'Leaf', swap: true }
  
  -- Pricing
  total_amount_cents INTEGER,
  payment_status TEXT DEFAULT 'unpaid', -- 'unpaid', 'paid', 'refunded'
  mpesa_receipt_number TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Order Items (For Retail)
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price_at_purchase_cents INTEGER NOT NULL
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE ev_batteries ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Basic Policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Branches are viewable by everyone" ON branches FOR SELECT USING (true);

CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);

CREATE POLICY "Customers can view own orders" ON orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "Customers can create orders" ON orders FOR INSERT WITH CHECK (auth.uid() = customer_id);

COMMIT;
