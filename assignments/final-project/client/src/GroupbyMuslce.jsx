import { useState } from "react";
import WorkoutLog from "./WorkoutLog.jsx";
// component which groups workouts by muscle
function GroupbyMuslce (){
// state manamngemnt to tell react to update variable and redraw page when the data changes
    const [muscle, setMuscle] = useState([])
    const [totalMuscle, setTotalMuscle] = useState([])

// calling the api after the form has been submitted based on the option chose in the form 
// we send the muslce group chosen so that the db can search for it and return a value which has all the info about that muscle group
    async function loadMuscle(event){
        event.preventDefault();
        let chosen = event.target.group.value
        let response = await fetch("/getMuscleByGroup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ value: chosen})
          });

        let data = await response.json()
        let workout = data.workouts
        let totalVolume= data.totals
        setMuscle(workout)
        setTotalMuscle(totalVolume)
    }
// this is the form
    return(
        <div>
        <div>
        <form onSubmit={loadMuscle}>
        <select name="group">
            <option>Chest</option>
            <option>Back</option>
            <option>Legs</option>
            <option>Arms</option>
            <option>Core</option>
        </select>
         <button>Search</button>
         
    </form>
    </div>
 {/* creating a card for each workout */}
    <div className="totals">
      {totalMuscle.map((item) => (
        <div className="card">
          <p>{item._id}</p>
          <p className="best">{item.max} lbs</p>
          <p>{item.total} lbs total</p>
        </div>
      ))}
    </div>
    <div>

        <WorkoutLog workouts={muscle}/>

    </div>
    </div>
    )
}

export default GroupbyMuslce