// Firebase implementation
// In a real app, this would use the actual Firebase SDK

// Store user data
const users = new Map()

// Auth state observers
const observers = new Set()

// Current user
let currentUser = null

// Auth object
export const auth = {
  get currentUser() {
    return currentUser
  },

  onAuthStateChanged(callback) {
    // Add observer
    observers.add(callback)

    // Initial callback with current state
    setTimeout(() => {
      callback(currentUser)
    }, 0)

    // Return unsubscribe function
    return () => {
      observers.delete(callback)
    }
  },
}

// Notify all observers of auth state change
function notifyAuthStateChange() {
  observers.forEach((callback) => {
    callback(currentUser)
  })
}

// Sign in with email and password
export async function signInWithEmailAndPassword(auth, email, password) {
  // Check if user exists
  if (!users.has(email)) {
    throw new Error("User not found. Please check your email or sign up.")
  }

  const user = users.get(email)

  // Check password
  if (user.password !== password) {
    throw new Error("Incorrect password. Please try again.")
  }

  // Set current user
  currentUser = {
    uid: user.uid,
    email: user.email,
    displayName: user.name,
    photoURL: user.photoURL || null,
  }

  // Notify observers
  notifyAuthStateChange()

  return { user: currentUser }
}

// Create user with email and password
export async function createUserWithEmailAndPassword(auth, email, password) {
  // Check if user already exists
  if (users.has(email)) {
    throw new Error("Email already in use. Please use a different email or sign in.")
  }

  // Create new user
  const newUser = {
    uid: `user_${Date.now()}`,
    email,
    password,
    name: "",
    photoURL: null,
  }

  // Store user
  users.set(email, newUser)

  // Set current user
  currentUser = {
    uid: newUser.uid,
    email: newUser.email,
    displayName: newUser.name,
    photoURL: newUser.photoURL,
  }

  // Notify observers
  notifyAuthStateChange()

  return { user: currentUser }
}

// Sign out
export async function signOut(auth) {
  // Clear current user
  currentUser = null

  // Notify observers
  notifyAuthStateChange()

  return Promise.resolve()
}

// Create a demo user for testing
users.set("demo@example.com", {
  uid: "demo_user",
  email: "demo@example.com",
  password: "password123",
  name: "Demo User",
  photoURL: null,
})

