import { extractPPGFeatures, smoothSignal, processAdvancedPPG } from "./ppg-processor"
import type { UserHealthData } from "./types"

/**
 * Estimates glucose level based on PPG signal features and user health data
 * This is a sophisticated mock implementation for demonstration purposes
 * In a real application, this would use a trained ML model
 */
export function estimateGlucose(ppgSignal: number[], healthData?: UserHealthData): number {
  // Apply smoothing to reduce noise
  const smoothedSignal = smoothSignal(ppgSignal, 7)

  // Extract features from the PPG signal
  const features = extractPPGFeatures(smoothedSignal)

  // Process advanced PPG features (in a real app, this would be more sophisticated)
  const advancedFeatures = processAdvancedPPG(smoothedSignal)

  // Base glucose level (healthy range is typically 70-140 mg/dL)
  let baseGlucose = 100

  // Adjust based on user health data if available
  if (healthData) {
    // Age factor (glucose tends to increase with age)
    const ageFactor = Math.max(0, (healthData.age - 30) * 0.2)

    // BMI calculation and factor
    const heightInMeters = healthData.height / 100
    const bmi = healthData.weight / (heightInMeters * heightInMeters)
    const bmiFactor = Math.max(0, (bmi - 25) * 0.5)

    // Time since last meal factor
    const mealFactor = Math.max(0, (4 - healthData.lastMeal) * 5)

    // Activity level factor
    const activityFactor = healthData.activityLevel === "high" ? -5 : healthData.activityLevel === "moderate" ? -2 : 0

    // Adjust base glucose
    baseGlucose += ageFactor + bmiFactor + mealFactor + activityFactor
  }

  // Use the extracted features to adjust the glucose estimate
  // This is a mock formula and not medically accurate
  const amplitudeEffect = features.amplitude * 0.15
  const frequencyEffect = features.frequency * 20
  const areaEffect = (features.areaUnderCurve / ppgSignal.length) * 0.02
  const variabilityEffect = features.variability * 0.3

  // Heart rate effect (from advanced processing)
  const heartRateEffect = (advancedFeatures.heartRate - 70) * 0.1

  // Add some randomness to simulate variation (would be replaced by ML model prediction)
  const randomVariation = Math.random() * 15 - 7.5

  // Calculate final glucose estimate
  let glucoseEstimate =
    baseGlucose + amplitudeEffect + frequencyEffect + areaEffect + variabilityEffect + heartRateEffect + randomVariation

  // Ensure the result is within a plausible range
  glucoseEstimate = Math.max(60, Math.min(250, glucoseEstimate))

  // Round to 1 decimal place
  return Math.round(glucoseEstimate * 10) / 10
}

/**
 * Classifies the glucose level according to medical standards
 */
export function classifyGlucoseLevel(glucoseValue: number): "Low" | "Normal" | "High" {
  if (glucoseValue < 70) return "Low"
  if (glucoseValue > 180) return "High"
  return "Normal"
}

/**
 * Provides a recommendation based on the glucose level
 */
export function getRecommendation(glucoseValue: number): string {
  if (glucoseValue < 70) {
    return "Your glucose level appears to be low. Consider consuming 15-20 grams of fast-acting carbohydrates like fruit juice, glucose tablets, or honey. Wait 15 minutes and recheck your levels. If still low, repeat treatment. If you experience severe symptoms like confusion or loss of consciousness, seek immediate medical attention."
  } else if (glucoseValue < 80) {
    return "Your glucose level is on the lower side of normal. Consider having a small snack containing carbohydrates and protein, such as an apple with peanut butter or a small sandwich, especially if you plan to exercise or delay your next meal."
  } else if (glucoseValue > 180 && glucoseValue <= 240) {
    return "Your glucose level is elevated. Stay hydrated by drinking water. Consider light physical activity like walking to help lower your levels. Monitor your levels more frequently over the next few hours. If this pattern continues, review your meal choices and portion sizes."
  } else if (glucoseValue > 240) {
    return "Your glucose level is significantly elevated. Drink plenty of water to stay hydrated. Check for ketones if you have type 1 diabetes. Review your medication schedule and dosage. If levels remain high or you feel unwell, contact your healthcare provider promptly."
  } else {
    return "Your glucose level is within the normal range (70-180 mg/dL). Continue your current monitoring and management strategies. Regular physical activity, balanced meals, and consistent monitoring will help maintain this healthy range."
  }
}

/**
 * Predicts future glucose levels based on current trends and user behavior
 * This would be implemented with a time-series prediction model in a real app
 */
export function predictGlucoseTrend(
  readings: number[],
  mealData?: { carbs: number; timeSince: number }[],
  activityData?: { intensity: string; duration: number; timeSince: number }[],
): {
  prediction: number[]
  confidence: number
} {
  // Placeholder implementation
  const prediction = readings.map((r) => r + (Math.random() * 10 - 5))
  return {
    prediction,
    confidence: 0.85,
  }
}

