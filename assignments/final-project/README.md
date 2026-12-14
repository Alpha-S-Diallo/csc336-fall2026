# Workout Tracker

**Render link** 
https://csc336-fall2026-cvo9.onrender.com/
## What it does

Workout Tracker is an app for logging workouts. You pick a muscle group, then enter the exercise, sets, reps, and weight. Workouts are saved in MongoDB, so they are still there when you come back.

You can also:

- See all of your previous workouts
- Pick a muscle group to see your heaviest weight and total weight lifted for each exercise
- Search for a workout by exercise name

## Going Deeper: More MongoDB

- **Aggregation:** the muscle group page groups workouts by exercise, adds up the total weight lifted (sets x reps x weight), and finds the heaviest weight.
- **Search:** the search page uses `$regex`, so typing part of a name, like "bench", finds the matching workouts.

Files:

- `server/server.js` (the `/getMuscleByGroup` and `/Search` routes)
- `client/src/GroupbyMuslce.jsx`
- `client/src/SearchWorkout.jsx`