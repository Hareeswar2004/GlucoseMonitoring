export interface User {
  uid: string
  email: string
  name?: string
  image?: string
}

export interface GlucoseReading {
  id: string
  userId: string
  timestamp: Date
  value: number
}

export interface Meal {
  id: string
  userId: string
  timestamp: Date
  name: string
  carbs: number
  type: string
}

export interface Activity {
  id: string
  userId: string
  timestamp: Date
  type: string
  duration: number
  intensity: string
}

export interface UserProfile {
  uid: string
  name?: string
  email?: string
  age?: number
  weight?: number
  height?: number
  diabetesType?: string
  notifications?: boolean
  dataSharing?: boolean
}

export interface UserHealthData {
  age: number
  weight: number
  height: number
  lastMeal: number
  activityLevel: string
}

