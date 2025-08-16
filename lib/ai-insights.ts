import type { GlucoseReading, Meal, Activity } from "./types"

/**
 * Generates AI-powered insights based on user data
 * In a real application, this would use a more sophisticated AI model
 */
export async function generateInsights(
  readings: GlucoseReading[],
  meals: Meal[],
  activities: Activity[],
): Promise<string[]> {
  // If not enough data, return generic insights
  if (readings.length < 3) {
    return [
      "Take more readings to receive personalized insights.",
      "Regular monitoring helps establish your baseline glucose patterns.",
      "Try to measure at consistent times each day for better tracking.",
    ]
  }

  const insights: string[] = []

  // Calculate basic statistics
  const values = readings.map((r) => r.value)
  const average = values.reduce((a, b) => a + b, 0) / values.length
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min

  // Time-based patterns
  const morningReadings = readings.filter((r) => {
    const hour = new Date(r.timestamp).getHours()
    return hour >= 6 && hour < 12
  })

  const afternoonReadings = readings.filter((r) => {
    const hour = new Date(r.timestamp).getHours()
    return hour >= 12 && hour < 18
  })

  const eveningReadings = readings.filter((r) => {
    const hour = new Date(r.timestamp).getHours()
    return hour >= 18 || hour < 6
  })

  // Calculate averages by time of day if enough data
  if (morningReadings.length >= 2 && afternoonReadings.length >= 2) {
    const morningAvg = morningReadings.reduce((a, b) => a + b.value, 0) / morningReadings.length
    const afternoonAvg = afternoonReadings.reduce((a, b) => a + b.value, 0) / afternoonReadings.length

    if (morningAvg > afternoonAvg + 15) {
      insights.push(
        `Your morning glucose levels tend to be higher (${morningAvg.toFixed(1)} mg/dL) than afternoon levels (${afternoonAvg.toFixed(1)} mg/dL). This is known as the "dawn phenomenon" and is common in many people.`,
      )
    } else if (afternoonAvg > morningAvg + 15) {
      insights.push(
        `Your afternoon glucose levels tend to be higher (${afternoonAvg.toFixed(1)} mg/dL) than morning levels (${morningAvg.toFixed(1)} mg/dL). This could be related to your meal patterns.`,
      )
    }
  }

  // Meal-related insights
  if (meals.length >= 2 && readings.length >= 4) {
    // Find readings that occurred within 2 hours after meals
    const postMealReadings = meals
      .map((meal) => {
        const mealTime = new Date(meal.timestamp).getTime()
        const relevantReadings = readings.filter((r) => {
          const readingTime = new Date(r.timestamp).getTime()
          const hoursDiff = (readingTime - mealTime) / (1000 * 60 * 60)
          return hoursDiff > 0 && hoursDiff <= 2
        })
        return { meal, readings: relevantReadings }
      })
      .filter((item) => item.readings.length > 0)

    if (postMealReadings.length >= 2) {
      const highCarbMeals = postMealReadings.filter((item) => item.meal.carbs > 50)
      const lowCarbMeals = postMealReadings.filter((item) => item.meal.carbs <= 50)

      if (highCarbMeals.length >= 2 && lowCarbMeals.length >= 2) {
        const highCarbAvg =
          highCarbMeals.flatMap((item) => item.readings.map((r) => r.value)).reduce((a, b) => a + b, 0) /
          highCarbMeals.flatMap((item) => item.readings).length

        const lowCarbAvg =
          lowCarbMeals.flatMap((item) => item.readings.map((r) => r.value)).reduce((a, b) => a + b, 0) /
          lowCarbMeals.flatMap((item) => item.readings).length

        if (highCarbAvg > lowCarbAvg + 20) {
          insights.push(
            `High-carb meals (>50g) appear to raise your glucose levels more significantly than low-carb meals. Consider moderating carbohydrate intake to maintain more stable glucose levels.`,
          )
        }
      }
    }
  }

  // Activity-related insights
  if (activities.length >= 2 && readings.length >= 4) {
    // Find readings that occurred within 3 hours after activities
    const postActivityReadings = activities
      .map((activity) => {
        const activityTime = new Date(activity.timestamp).getTime()
        const relevantReadings = readings.filter((r) => {
          const readingTime = new Date(r.timestamp).getTime()
          const hoursDiff = (readingTime - activityTime) / (1000 * 60 * 60)
          return hoursDiff > 0 && hoursDiff <= 3
        })
        return { activity, readings: relevantReadings }
      })
      .filter((item) => item.readings.length > 0)

    if (postActivityReadings.length >= 2) {
      const vigorousActivities = postActivityReadings.filter(
        (item) => item.activity.intensity === "vigorous" || item.activity.duration >= 45,
      )

      if (vigorousActivities.length >= 1) {
        const beforeAvg = readings.reduce((a, b) => a + b.value, 0) / readings.length
        const afterAvg =
          vigorousActivities.flatMap((item) => item.readings.map((r) => r.value)).reduce((a, b) => a + b, 0) /
          vigorousActivities.flatMap((item) => item.readings).length

        if (afterAvg < beforeAvg - 10) {
          insights.push(
            `Your glucose levels tend to decrease after vigorous physical activity. Regular exercise appears to help maintain lower glucose levels.`,
          )
        }
      }
    }
  }

  // General insights based on average and variability
  if (average > 140) {
    insights.push(
      `Your average glucose level (${average.toFixed(1)} mg/dL) is higher than the recommended target range. Consider discussing this with a healthcare provider.`,
    )
  } else if (average < 80) {
    insights.push(
      `Your average glucose level (${average.toFixed(1)} mg/dL) is on the lower side. Ensure you're eating regular meals and monitoring for symptoms of low blood sugar.`,
    )
  } else {
    insights.push(
      `Your average glucose level (${average.toFixed(1)} mg/dL) is within a healthy range. Continue your current monitoring and management strategies.`,
    )
  }

  if (range > 60) {
    insights.push(
      `Your glucose levels show significant variability (range of ${range.toFixed(1)} mg/dL). More consistent meal timing and composition may help stabilize your levels.`,
    )
  } else if (range < 30 && readings.length >= 5) {
    insights.push(
      `Your glucose levels are remarkably stable (range of ${range.toFixed(1)} mg/dL), which is excellent for overall health.`,
    )
  }

  // Add generic insights if we don't have enough specific ones
  if (insights.length < 3) {
    insights.push(`Regular monitoring helps establish your baseline glucose patterns.`)
    insights.push(`Try to measure at consistent times each day for better tracking.`)
    insights.push(`Consider logging meals and activities to identify how they affect your glucose levels.`)
  }

  return insights
}

