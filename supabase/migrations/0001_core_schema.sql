-- Prototype schema. All data is fictional.

CREATE TYPE user_role AS ENUM ('citizen', 'employee', 'admin');

CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users,
  role user_role NOT NULL DEFAULT 'citizen',
  full_name text,
  mobile text UNIQUE,
  preferred_language text NOT NULL DEFAULT 'kn' CHECK (preferred_language IN ('kn', 'en')),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE villages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  taluk text NOT NULL,
  district text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE wards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  village_id uuid NOT NULL REFERENCES villages(id),
  ward_number int NOT NULL,
  name text NOT NULL,
  UNIQUE (village_id, ward_number),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_code text UNIQUE NOT NULL,
  ward_id uuid NOT NULL REFERENCES wards(id),
  owner_profile_id uuid REFERENCES profiles(id),
  owner_name text NOT NULL,
  address text NOT NULL,
  property_type text NOT NULL CHECK (property_type IN ('residential', 'commercial', 'mixed')),
  area_sqm numeric,
  occupancy text,
  verified_status text NOT NULL DEFAULT 'unverified' CHECK (verified_status IN ('unverified', 'pending', 'verified')),
  qr_token text UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex'),
  lat numeric,
  lng numeric,
  is_sample boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tax_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid NOT NULL REFERENCES properties(id),
  financial_year text NOT NULL,
  annual_tax numeric NOT NULL,
  late_fee numeric NOT NULL DEFAULT 0,
  due_date date NOT NULL,
  UNIQUE (property_id, financial_year),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_mobile ON profiles(mobile);
CREATE INDEX idx_wards_village_id ON wards(village_id);
CREATE INDEX idx_properties_ward_id ON properties(ward_id);
CREATE INDEX idx_properties_owner_profile_id ON properties(owner_profile_id);
CREATE INDEX idx_properties_property_code ON properties(property_code);
CREATE INDEX idx_properties_qr_token ON properties(qr_token);
CREATE INDEX idx_tax_assessments_property_id ON tax_assessments(property_id);
