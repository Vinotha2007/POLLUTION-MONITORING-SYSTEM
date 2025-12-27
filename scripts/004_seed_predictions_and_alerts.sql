-- Generate pollution predictions for next 48 hours
DO $$
DECLARE
  station_record RECORD;
  hour_offset INTEGER;
  current_aqi INTEGER;
  predicted_aqi INTEGER;
  pred_category TEXT;
BEGIN
  FOR station_record IN SELECT id, city FROM public.monitoring_stations LOOP
    -- Get most recent AQI for this station
    SELECT aqi INTO current_aqi
    FROM public.pollution_readings
    WHERE station_id = station_record.id
    ORDER BY timestamp DESC
    LIMIT 1;
    
    -- Generate predictions for next 48 hours
    FOR hour_offset IN 1..48 LOOP
      -- Add some trend and randomness
      predicted_aqi := GREATEST(10, LEAST(500, 
        current_aqi + ((random() - 0.5) * 40)::INTEGER
      ));
      
      pred_category := CASE
        WHEN predicted_aqi <= 50 THEN 'Good'
        WHEN predicted_aqi <= 100 THEN 'Moderate'
        WHEN predicted_aqi <= 200 THEN 'Unhealthy for Sensitive Groups'
        WHEN predicted_aqi <= 300 THEN 'Unhealthy'
        WHEN predicted_aqi <= 400 THEN 'Very Unhealthy'
        ELSE 'Hazardous'
      END;
      
      INSERT INTO public.pollution_predictions (
        station_id, prediction_time, predicted_aqi, predicted_category,
        confidence_score, weather_factors
      ) VALUES (
        station_record.id,
        NOW() + (hour_offset || ' hours')::INTERVAL,
        predicted_aqi,
        pred_category,
        (70 + random() * 25)::DECIMAL(5,2),
        jsonb_build_object(
          'wind_speed', (2 + random() * 15)::DECIMAL(5,2),
          'humidity', (40 + random() * 40)::DECIMAL(5,2),
          'temperature', (15 + random() * 20)::DECIMAL(5,2)
        )
      );
      
      current_aqi := predicted_aqi;
    END LOOP;
  END LOOP;
END $$;

-- Create active alerts for high pollution areas
INSERT INTO public.pollution_alerts (station_id, alert_type, severity, message, aqi_value)
SELECT 
  id,
  'High Pollution',
  CASE
    WHEN latest_aqi >= 300 THEN 'Critical'
    WHEN latest_aqi >= 200 THEN 'High'
    ELSE 'Moderate'
  END,
  CASE
    WHEN latest_aqi >= 300 THEN 'Critical pollution levels detected! Avoid outdoor activities. Vulnerable groups should stay indoors.'
    WHEN latest_aqi >= 200 THEN 'High pollution levels detected. Limit outdoor exposure, especially for sensitive groups.'
    ELSE 'Moderate pollution levels. Sensitive individuals should consider limiting prolonged outdoor activities.'
  END,
  latest_aqi
FROM (
  SELECT 
    pr.station_id as id,
    pr.aqi as latest_aqi
  FROM public.pollution_readings pr
  INNER JOIN (
    SELECT station_id, MAX(timestamp) as max_time
    FROM public.pollution_readings
    GROUP BY station_id
  ) latest ON pr.station_id = latest.station_id AND pr.timestamp = latest.max_time
  WHERE pr.aqi >= 150
) high_pollution_stations;
