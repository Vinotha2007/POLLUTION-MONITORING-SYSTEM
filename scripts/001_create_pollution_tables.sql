-- Create monitoring stations table
CREATE TABLE IF NOT EXISTS public.monitoring_stations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  station_type TEXT DEFAULT 'government',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create pollution readings table
CREATE TABLE IF NOT EXISTS public.pollution_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  station_id UUID REFERENCES public.monitoring_stations(id) ON DELETE CASCADE,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  pm25 DECIMAL(10, 2),
  pm10 DECIMAL(10, 2),
  no2 DECIMAL(10, 2),
  so2 DECIMAL(10, 2),
  co DECIMAL(10, 2),
  o3 DECIMAL(10, 2),
  aqi INTEGER NOT NULL,
  aqi_category TEXT NOT NULL,
  temperature DECIMAL(5, 2),
  humidity DECIMAL(5, 2),
  wind_speed DECIMAL(5, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  age INTEGER,
  health_conditions TEXT[],
  notification_preferences JSONB DEFAULT '{"push": true, "email": false}'::jsonb,
  home_location TEXT,
  home_latitude DECIMAL(10, 8),
  home_longitude DECIMAL(11, 8),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create pollution alerts table
CREATE TABLE IF NOT EXISTS public.pollution_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  station_id UUID REFERENCES public.monitoring_stations(id) ON DELETE CASCADE,
  alert_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  message TEXT NOT NULL,
  aqi_value INTEGER NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  resolved_at TIMESTAMP WITH TIME ZONE
);

-- Create user alerts table (for personalized alerts)
CREATE TABLE IF NOT EXISTS public.user_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  alert_id UUID REFERENCES public.pollution_alerts(id) ON DELETE CASCADE,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create pollution predictions table
CREATE TABLE IF NOT EXISTS public.pollution_predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  station_id UUID REFERENCES public.monitoring_stations(id) ON DELETE CASCADE,
  prediction_time TIMESTAMP WITH TIME ZONE NOT NULL,
  predicted_aqi INTEGER NOT NULL,
  predicted_category TEXT NOT NULL,
  confidence_score DECIMAL(5, 2),
  weather_factors JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create community reports table
CREATE TABLE IF NOT EXISTS public.community_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  report_type TEXT NOT NULL,
  description TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  image_url TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for user_alerts
CREATE POLICY "Users can view their own alerts" ON public.user_alerts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own alerts" ON public.user_alerts
  FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for community_reports
CREATE POLICY "Users can view all community reports" ON public.community_reports
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own reports" ON public.community_reports
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reports" ON public.community_reports
  FOR UPDATE USING (auth.uid() = user_id);

-- Public read access for monitoring stations and readings (no auth required)
ALTER TABLE public.monitoring_stations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pollution_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pollution_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pollution_predictions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view monitoring stations" ON public.monitoring_stations
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view pollution readings" ON public.pollution_readings
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view pollution alerts" ON public.pollution_alerts
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view pollution predictions" ON public.pollution_predictions
  FOR SELECT USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_pollution_readings_station_timestamp 
  ON public.pollution_readings(station_id, timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_pollution_readings_timestamp 
  ON public.pollution_readings(timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_monitoring_stations_city 
  ON public.monitoring_stations(city);

CREATE INDEX IF NOT EXISTS idx_pollution_alerts_active 
  ON public.pollution_alerts(is_active, timestamp DESC);

CREATE INDEX IF NOT EXISTS idx_pollution_predictions_station_time 
  ON public.pollution_predictions(station_id, prediction_time);
