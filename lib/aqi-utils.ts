// Utility functions for AQI calculations and categorization

export interface AQICategory {
  name: string
  color: string
  textColor: string
  description: string
  healthImplications: string
  cautionaryStatement: string
}

export const AQI_CATEGORIES: Record<string, AQICategory> = {
  Good: {
    name: "Good",
    color: "bg-emerald-500",
    textColor: "text-emerald-700",
    description: "Air quality is satisfactory",
    healthImplications: "Air quality is considered satisfactory, and air pollution poses little or no risk.",
    cautionaryStatement: "None",
  },
  Moderate: {
    name: "Moderate",
    color: "bg-yellow-500",
    textColor: "text-yellow-700",
    description: "Acceptable air quality",
    healthImplications:
      "Air quality is acceptable; however, some pollutants may be a concern for very sensitive people.",
    cautionaryStatement:
      "Active children and adults, and people with respiratory disease should limit prolonged outdoor exertion.",
  },
  "Unhealthy for Sensitive Groups": {
    name: "Unhealthy for Sensitive Groups",
    color: "bg-orange-500",
    textColor: "text-orange-700",
    description: "Sensitive groups may experience health effects",
    healthImplications:
      "Members of sensitive groups may experience health effects. The general public is not likely to be affected.",
    cautionaryStatement:
      "Active children and adults, and people with respiratory disease should limit prolonged outdoor exertion.",
  },
  Unhealthy: {
    name: "Unhealthy",
    color: "bg-red-500",
    textColor: "text-red-700",
    description: "Everyone may begin to experience health effects",
    healthImplications:
      "Everyone may begin to experience health effects; members of sensitive groups may experience more serious effects.",
    cautionaryStatement:
      "Active children and adults, and people with respiratory disease should avoid prolonged outdoor exertion.",
  },
  "Very Unhealthy": {
    name: "Very Unhealthy",
    color: "bg-purple-600",
    textColor: "text-purple-700",
    description: "Health alert: everyone may experience serious effects",
    healthImplications: "Health warnings of emergency conditions. The entire population is more likely to be affected.",
    cautionaryStatement: "Everyone should avoid all outdoor exertion.",
  },
  Hazardous: {
    name: "Hazardous",
    color: "bg-rose-900",
    textColor: "text-rose-900",
    description: "Health emergency: entire population affected",
    healthImplications: "Health alert: everyone may experience more serious health effects.",
    cautionaryStatement: "Everyone should avoid all outdoor exertion. Stay indoors with windows and doors closed.",
  },
}

export function getAQICategory(aqi: number): AQICategory {
  if (aqi <= 50) return AQI_CATEGORIES["Good"]
  if (aqi <= 100) return AQI_CATEGORIES["Moderate"]
  if (aqi <= 200) return AQI_CATEGORIES["Unhealthy for Sensitive Groups"]
  if (aqi <= 300) return AQI_CATEGORIES["Unhealthy"]
  if (aqi <= 400) return AQI_CATEGORIES["Very Unhealthy"]
  return AQI_CATEGORIES["Hazardous"]
}

export function getAQIColor(aqi: number): string {
  return getAQICategory(aqi).color
}

export function getHealthRecommendation(aqi: number, hasHealthConditions = false): string {
  const category = getAQICategory(aqi)

  if (hasHealthConditions && aqi > 100) {
    return "⚠️ Given your health conditions, we strongly recommend staying indoors and avoiding outdoor activities."
  }

  return category.cautionaryStatement
}

export function formatPollutantValue(value: number | null, unit = "µg/m³"): string {
  if (value === null) return "N/A"
  return `${value.toFixed(1)} ${unit}`
}
