-- Insert sample monitoring stations for major Indian cities
INSERT INTO public.monitoring_stations (name, location, latitude, longitude, city, state, station_type) VALUES
  ('Connaught Place', 'Central Delhi', 28.6315, 77.2167, 'Delhi', 'Delhi', 'government'),
  ('Anand Vihar', 'East Delhi', 28.6469, 77.3158, 'Delhi', 'Delhi', 'government'),
  ('R K Puram', 'South Delhi', 28.5629, 77.1824, 'Delhi', 'Delhi', 'government'),
  ('Dwarka', 'West Delhi', 28.5921, 77.0460, 'Delhi', 'Delhi', 'government'),
  
  ('Worli', 'South Mumbai', 19.0130, 72.8181, 'Mumbai', 'Maharashtra', 'government'),
  ('Bandra', 'Western Mumbai', 19.0596, 72.8295, 'Mumbai', 'Maharashtra', 'government'),
  ('Colaba', 'South Mumbai', 18.9067, 72.8147, 'Mumbai', 'Maharashtra', 'government'),
  
  ('Silk Board', 'South Bangalore', 12.9180, 77.6227, 'Bangalore', 'Karnataka', 'government'),
  ('BTM Layout', 'South Bangalore', 12.9166, 77.6101, 'Bangalore', 'Karnataka', 'government'),
  ('Whitefield', 'East Bangalore', 12.9698, 77.7499, 'Bangalore', 'Karnataka', 'government'),
  
  ('Ballygunge', 'South Kolkata', 22.5326, 88.3639, 'Kolkata', 'West Bengal', 'government'),
  ('Jadavpur', 'South Kolkata', 22.4983, 88.3672, 'Kolkata', 'West Bengal', 'government'),
  
  ('T Nagar', 'Central Chennai', 13.0418, 80.2341, 'Chennai', 'Tamil Nadu', 'government'),
  ('Velachery', 'South Chennai', 12.9750, 80.2212, 'Chennai', 'Tamil Nadu', 'government')
ON CONFLICT DO NOTHING;
