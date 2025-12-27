-- Function to generate realistic pollution data with variation
CREATE OR REPLACE FUNCTION generate_pollution_reading(
  station_uuid UUID,
  base_aqi INTEGER,
  time_offset INTERVAL
) RETURNS void AS $$
DECLARE
  random_factor DECIMAL := 0.8 + (random() * 0.4); -- 0.8 to 1.2 multiplier
  calculated_aqi INTEGER;
  aqi_cat TEXT;
  pm25_val DECIMAL;
  pm10_val DECIMAL;
BEGIN
  calculated_aqi := GREATEST(10, LEAST(500, (base_aqi * random_factor)::INTEGER));
  
  -- Determine AQI category
  aqi_cat := CASE
    WHEN calculated_aqi <= 50 THEN 'Good'
    WHEN calculated_aqi <= 100 THEN 'Moderate'
    WHEN calculated_aqi <= 200 THEN 'Unhealthy for Sensitive Groups'
    WHEN calculated_aqi <= 300 THEN 'Unhealthy'
    WHEN calculated_aqi <= 400 THEN 'Very Unhealthy'
    ELSE 'Hazardous'
  END;
  
  -- Calculate pollutant values based on AQI
  pm25_val := (calculated_aqi * 0.4 * random())::DECIMAL(10,2);
  pm10_val := (calculated_aqi * 0.6 * random())::DECIMAL(10,2);
  
  INSERT INTO public.pollution_readings (
    station_id, timestamp, pm25, pm10, no2, so2, co, o3, aqi, aqi_category,
    temperature, humidity, wind_speed
  ) VALUES (
    station_uuid,
    NOW() - time_offset,
    pm25_val,
    pm10_val,
    (10 + random() * 80)::DECIMAL(10,2),
    (5 + random() * 40)::DECIMAL(10,2),
    (0.5 + random() * 3)::DECIMAL(10,2),
    (20 + random() * 100)::DECIMAL(10,2),
    calculated_aqi,
    aqi_cat,
    (15 + random() * 20)::DECIMAL(5,2),
    (40 + random() * 40)::DECIMAL(5,2),
    (2 + random() * 15)::DECIMAL(5,2)
  );
END;
$$ LANGUAGE plpgsql;

-- Generate readings for the last 24 hours for each station
DO $$
DECLARE
  station_record RECORD;
  hour_offset INTEGER;
  base_aqi_value INTEGER;
BEGIN
  FOR station_record IN SELECT id, city FROM public.monitoring_stations LOOP
    -- Set base AQI based on city (Delhi worse than others)
    base_aqi_value := CASE
      WHEN station_record.city = 'Delhi' THEN 180 + (random() * 100)::INTEGER
      WHEN station_record.city = 'Mumbai' THEN 120 + (random() * 60)::INTEGER
      WHEN station_record.city = 'Kolkata' THEN 140 + (random() * 80)::INTEGER
      ELSE 80 + (random() * 60)::INTEGER
    END;
    
    -- Generate hourly readings for last 24 hours
    FOR hour_offset IN 0..23 LOOP
      PERFORM generate_pollution_reading(
        station_record.id,
        base_aqi_value,
        (hour_offset || ' hours')::INTERVAL
      );
    END LOOP;
  END LOOP;
END $$;

-- Clean up the helper function
DROP FUNCTION IF EXISTS generate_pollution_reading;
