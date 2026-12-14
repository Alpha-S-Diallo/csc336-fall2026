

 {/* Component which prints workouts  */}
function WorkoutLog(props) {
    return (
      props.workouts.map((workout) => (
        <p>{workout.group}: <b>{workout.name}</b> , {workout.sets} sets of {workout.reps}, {workout.weight} lbs, <span>{workout.date}</span></p>
      ))
    );
  }
  
  export default WorkoutLog;