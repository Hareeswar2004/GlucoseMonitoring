import type { GlucoseReading, Meal, Activity, UserProfile } from "./types"

// Mock database functions
// In a real app, these would interact with Firebase Firestore or another database

// Sample data for demonstration
const mockReadings: GlucoseReading[] = [
  { id: "1", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), value: 95 },
  { id: "2", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), value: 110 },
  { id: "3", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), value: 130 },
  { id: "4", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), value: 105 },
  { id: "5", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10), value: 90 },
  { id: "6", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), value: 100 },
  { id: "7", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 28), value: 115 },
  { id: "8", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 32), value: 125 },
  { id: "9", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), value: 105 },
  { id: "10", userId: "user123", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72), value: 95 },
]

const mockMeals: Meal[] = [
  {
    id: "1",
    userId: "user123",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    name: "Breakfast",
    carbs: 45,
    type: "breakfast",
  },
  {
    id: "2",
    userId: "user123",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 7),
    name: "Lunch",
    carbs: 60,
    type: "lunch",
  },
  {
    id: "3",
    userId: "user123",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
    name: "Dinner",
    carbs: 50,
    type: "dinner",
  },
]

const mockActivities: Activity[] = [
  {
    id: "1",
    userId: "user123",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    type: "Walking",
    duration: 30,
    intensity: "moderate",
  },
  {
    id: "2",
    userId: "user123",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    type: "Running",
    duration: 45,
    intensity: "vigorous",
  },
]

const mockUserProfile: UserProfile = {
  uid: "user123",
  name: "Demo User",
  email: "demo@example.com",
  age: 35,
  weight: 70,
  height: 175,
  diabetesType: "none",
  notifications: true,
  dataSharing: false,
}

// Save a glucose reading
export async function saveReading(reading: GlucoseReading): Promise<void> {
  console.log("Saving reading:", reading)
  mockReadings.push(reading)
  return Promise.resolve()
}

// Get glucose readings
export async function getReadings(
  userId: string,
  timeRange: "day" | "week" | "month" | "custom" = "day",
  limit?: number,
  startDate?: Date,
  endDate?: Date,
): Promise<GlucoseReading[]> {
  // Filter by time range
  let filteredReadings = mockReadings.filter((r) => r.userId === userId)

  if (timeRange === "custom" && startDate && endDate) {
    filteredReadings = filteredReadings.filter((r) => r.timestamp >= startDate && r.timestamp <= endDate)
  } else {
    const now = new Date()
    let cutoff: Date

    switch (timeRange) {
      case "day":
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        break
      case "week":
        cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case "month":
        cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
      default:
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000)
    }

    filteredReadings = filteredReadings.filter((r) => r.timestamp >= cutoff)
  }

  // Sort by timestamp (newest first)
  filteredReadings.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

  // Apply limit if specified
  if (limit && limit > 0) {
    filteredReadings = filteredReadings.slice(0, limit)
  }

  return Promise.resolve(filteredReadings)
}

// Add a meal
export async function addMeal(userId: string, meal: Omit<Meal, "id">): Promise<void> {
  const newMeal: Meal = {
    ...meal,
    id: Date.now().toString(),
    userId,
  }

  mockMeals.push(newMeal)
  return Promise.resolve()
}

// Get meals
export async function getMeals(
  userId: string,
  timeRange: "day" | "week" | "month" | "custom" = "day",
  startDate?: Date,
  endDate?: Date,
): Promise<Meal[]> {
  // Similar filtering logic as getReadings
  let filteredMeals = mockMeals.filter((m) => m.userId === userId)

  if (timeRange === "custom" && startDate && endDate) {
    filteredMeals = filteredMeals.filter((m) => m.timestamp >= startDate && m.timestamp <= endDate)
  } else {
    const now = new Date()
    let cutoff: Date

    switch (timeRange) {
      case "day":
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        break
      case "week":
        cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case "month":
        cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
      default:
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000)
    }

    filteredMeals = filteredMeals.filter((m) => m.timestamp >= cutoff)
  }

  // Sort by timestamp (newest first)
  filteredMeals.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

  return Promise.resolve(filteredMeals)
}

// Add an activity
export async function addActivity(userId: string, activity: Omit<Activity, "id">): Promise<void> {
  const newActivity: Activity = {
    ...activity,
    id: Date.now().toString(),
    userId,
  }

  mockActivities.push(newActivity)
  return Promise.resolve()
}

// Get activities
export async function getActivities(
  userId: string,
  timeRange: "day" | "week" | "month" | "custom" = "day",
  startDate?: Date,
  endDate?: Date,
): Promise<Activity[]> {
  // Similar filtering logic as getReadings
  let filteredActivities = mockActivities.filter((a) => a.userId === userId)

  if (timeRange === "custom" && startDate && endDate) {
    filteredActivities = filteredActivities.filter((a) => a.timestamp >= startDate && a.timestamp <= endDate)
  } else {
    const now = new Date()
    let cutoff: Date

    switch (timeRange) {
      case "day":
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        break
      case "week":
        cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case "month":
        cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
      default:
        cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000)
    }

    filteredActivities = filteredActivities.filter((a) => a.timestamp >= cutoff)
  }

  // Sort by timestamp (newest first)
  filteredActivities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

  return Promise.resolve(filteredActivities)
}

// Get user profile
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  if (userId === mockUserProfile.uid) {
    return Promise.resolve(mockUserProfile)
  }
  return Promise.resolve(null)
}

// Update user profile
export async function updateUserProfile(userId: string, data: Partial<UserProfile>): Promise<void> {
  Object.assign(mockUserProfile, data)
  return Promise.resolve()
}

