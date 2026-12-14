import { useState } from "react";
import WorkoutLog from "./WorkoutLog.jsx";
function SearchWorkout(){
const [searchState,setSearch] = useState([])
// this is for telling react to update the state as new data comes for the workout being searched
    
    async function searchFunction(event){
        event.preventDefault()
            // post to server to get data back based on specifc workout searched for
         let search = event.target.search.value
         let response = await fetch("/Search", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ val:search })
          });

        let data = await response.json()
        setSearch(data)
        
    }
    
return(

<div>
<div>
   {/* This is the input field form which we pass a searchfunction to it on submit on the butotn */}
    <form onSubmit={searchFunction}>
  <input name="search" placeholder="Search by exercise, like bench press" required />
  <button >Search</button>

</form>

</div>
 {/* We are using props here to pass in a component which has a parameter of workouts */}
<div>
<WorkoutLog workouts={searchState}/>


</div>

</div>




    )
}

export default SearchWorkout