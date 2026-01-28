import api from './api'

// ADD workout
export const addWorkout = (workout) => {
  return api.post('/workouts', workout)
}

// GET logged-in user's workouts
export const getMyWorkouts = () => {
  return api.get('/workouts')
}

// MARK workout as completed
export const completeWorkout = (workoutId) => {
  return api.patch(`/workouts/${workoutId}/complete`)
}
