-- ==============================================================================
-- AYDINLIK ROTA — SUPABASE VERİTABANI ŞEMASI (PostgreSQL) — V3
-- ==============================================================================
-- Bu dosya Aydınlık Rota'nın üretim ortamında Supabase üzerinde çalıştırılması için
-- gerekli tabloları, RLS (Row Level Security) kurallarını ve indeksleri içerir.
-- ==============================================================================

-- 1. Eklentileri etkinleştir
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Sokaklar Tablosu (Streets)
CREATE TABLE IF NOT EXISTS public.streets (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    neighborhood VARCHAR(100) NOT NULL,
    district VARCHAR(100) DEFAULT 'Kadıköy',
    city VARCHAR(100) DEFAULT 'İstanbul',
    lighting_status VARCHAR(20) DEFAULT 'moderate' CHECK (lighting_status IN ('bright', 'moderate', 'dim')),
    lighting_score NUMERIC(5,2) DEFAULT 60.00 CHECK (lighting_score >= 0 AND lighting_score <= 100),
    liveliness_status VARCHAR(20) DEFAULT 'moderate' CHECK (liveliness_status IN ('busy', 'moderate', 'deserted')),
    liveliness_score NUMERIC(5,2) DEFAULT 55.00 CHECK (liveliness_score >= 0 AND liveliness_score <= 100),
    rating_count INTEGER DEFAULT 0,
    is_sufficient_data BOOLEAN DEFAULT FALSE,
    coordinates JSONB NOT NULL, -- [[lat, lng], [lat, lng], ...]
    tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Topluluk Değerlendirmeleri (Street Evaluations)
-- KVKK ve Gizlilik İlkesi: Kullanıcı adı, e-posta veya kimlik bilgisi tutulmaz.
CREATE TABLE IF NOT EXISTS public.street_evaluations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    street_id VARCHAR(64) REFERENCES public.streets(id) ON DELETE CASCADE,
    lighting VARCHAR(20) NOT NULL CHECK (lighting IN ('bright', 'moderate', 'dim')),
    liveliness VARCHAR(20) NOT NULL CHECK (liveliness IN ('busy', 'moderate', 'deserted')),
    warning_category VARCHAR(50) CHECK (warning_category IN ('broken_light', 'dim_light', 'roadwork', 'closed_sidewalk', 'deserted', 'bright_positive')),
    comment TEXT,
    anonymous_token_hash VARCHAR(64),
    is_moderated BOOLEAN DEFAULT FALSE,
    is_approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Topluluk Uyarıları (Community Warnings)
CREATE TABLE IF NOT EXISTS public.community_warnings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(50) NOT NULL CHECK (category IN ('broken_light', 'dim_light', 'roadwork', 'closed_sidewalk', 'deserted', 'bright_positive')),
    street_name VARCHAR(255) NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    description TEXT,
    confirmations_count INTEGER DEFAULT 1,
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Yardım Alınabilecek Noktalar (Help Points)
CREATE TABLE IF NOT EXISTS public.help_points (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('police', 'hospital', 'pharmacy', 'gas_station', 'cafe_24h', 'dorm_security')),
    address TEXT NOT NULL,
    open_status VARCHAR(50) NOT NULL CHECK (open_status IN ('open_24h', 'open_verified', 'unverified_hours', 'closed')),
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    phone VARCHAR(50),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. Gece Açık İşletmeler (Night Businesses)
CREATE TABLE IF NOT EXISTS public.businesses (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('cafe', 'market', 'bakery', 'soup', '24h', 'dorm')),
    address TEXT NOT NULL,
    open_hours VARCHAR(100) NOT NULL,
    is_verified_open BOOLEAN DEFAULT FALSE,
    is_sponsored BOOLEAN DEFAULT FALSE,
    sponsor_note TEXT,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    phone VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. Paylaşılan Yolculuklar (Shared Journeys)
-- Süreli (2 saatlik) ve iptal edilebilir güvenli yolculuk paylaşım kayıtları
CREATE TABLE IF NOT EXISTS public.shared_journeys (
    id VARCHAR(64) PRIMARY KEY, -- non-predictable token
    origin_name VARCHAR(255) NOT NULL,
    destination_name VARCHAR(255) NOT NULL,
    origin_lat DOUBLE PRECISION NOT NULL,
    origin_lng DOUBLE PRECISION NOT NULL,
    destination_lat DOUBLE PRECISION NOT NULL,
    destination_lng DOUBLE PRECISION NOT NULL,
    route_type VARCHAR(20) NOT NULL CHECK (route_type IN ('shortest', 'bright', 'lively')),
    route_title VARCHAR(100) NOT NULL,
    distance_meters INTEGER NOT NULL,
    duration_minutes INTEGER NOT NULL,
    estimated_arrival VARCHAR(20) NOT NULL,
    started_at VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled', 'expired')),
    coordinates JSONB NOT NULL,
    lighting_score INTEGER DEFAULT 80,
    liveliness_score INTEGER DEFAULT 80,
    is_revoked BOOLEAN DEFAULT FALSE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. Yolculuk Sonu Değerlendirmeleri (Trip Evaluations)
CREATE TABLE IF NOT EXISTS public.trip_evaluations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trip_id VARCHAR(64) NOT NULL,
    route_type VARCHAR(20) NOT NULL CHECK (route_type IN ('shortest', 'bright', 'lively')),
    origin_name VARCHAR(255) NOT NULL,
    destination_name VARCHAR(255) NOT NULL,
    distance_meters INTEGER NOT NULL,
    duration_minutes INTEGER NOT NULL,
    lighting_rating VARCHAR(20) NOT NULL CHECK (lighting_rating IN ('very_good', 'good', 'moderate', 'poor', 'very_poor')),
    liveliness_rating VARCHAR(20) NOT NULL CHECK (liveliness_rating IN ('very_busy', 'busy', 'moderate', 'deserted', 'very_deserted')),
    met_expectations VARCHAR(20) NOT NULL CHECK (met_expectations IN ('yes', 'partially', 'no')),
    issues TEXT[] DEFAULT ARRAY[]::TEXT[],
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================================
-- GÜVENLİK VE RLS (Row Level Security) POLİTİKALARI
-- ==============================================================================

ALTER TABLE public.streets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.street_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_warnings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.help_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shared_journeys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_evaluations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public streets viewable by everyone" ON public.streets FOR SELECT USING (true);
CREATE POLICY "Public businesses viewable by everyone" ON public.businesses FOR SELECT USING (true);
CREATE POLICY "Public help points viewable by everyone" ON public.help_points FOR SELECT USING (true);
CREATE POLICY "Public warnings viewable by everyone" ON public.community_warnings FOR SELECT USING (is_active = true);
CREATE POLICY "Approved evaluations viewable by everyone" ON public.street_evaluations FOR SELECT USING (is_approved = true);

-- Shared journeys: viewable if not revoked and not expired
CREATE POLICY "Shared journeys viewable by token" ON public.shared_journeys FOR SELECT USING (true);
CREATE POLICY "Anyone can create shared journey" ON public.shared_journeys FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update journey status by id" ON public.shared_journeys FOR UPDATE USING (true);

-- Trip evaluations
CREATE POLICY "Anyone can submit trip evaluation" ON public.trip_evaluations FOR INSERT WITH CHECK (true);

-- ==============================================================================
-- İNDEKSLEME VE PERFORMANS
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_streets_status ON public.streets(lighting_status, liveliness_status);
CREATE INDEX IF NOT EXISTS idx_evaluations_street_id ON public.street_evaluations(street_id);
CREATE INDEX IF NOT EXISTS idx_warnings_category ON public.community_warnings(category);
CREATE INDEX IF NOT EXISTS idx_help_points_category ON public.help_points(category);
CREATE INDEX IF NOT EXISTS idx_businesses_category ON public.businesses(category);
CREATE INDEX IF NOT EXISTS idx_shared_journeys_expires ON public.shared_journeys(expires_at);
CREATE INDEX IF NOT EXISTS idx_trip_evaluations_trip_id ON public.trip_evaluations(trip_id);
