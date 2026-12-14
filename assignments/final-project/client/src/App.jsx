import { useState } from "react";
import WorkoutForm from "./WorkoutForm.jsx";
import WorkoutLog from "./WorkoutLog.jsx";
import Workoutbutton from "./Workoutbutton.jsx";
import  GroupbyMuslce from "./GroupbyMuslce.jsx";
import  SearchWorkout from "./SearchWorkout.jsx";
import { useEffect } from "react";
function App() {
  // let bodyGroups = ["Chest","Back","Legs","Arms","Core"];
  const [view, setView] = useState("none");
  // state managemnt 

  const [workouts,setWorkouts] = useState([]);

  function logWorkout() {
    console.log("log workout clicked");
    setView("log")
  }

// save workout function that saves a workout in the db by hitting the endpoint on the sever and sending the workout informaiotn 
  async function saveWorkout(event){
    event.preventDefault();
    let response = await fetch("/saveWorkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        group: event.target.group.value,
        name: event.target.exercise.value,
        sets: event.target.sets.value,
        reps: event.target.reps.value,
        weight: event.target.weight.value
      })
    });

    getWorkouts()
  }
  // get workout function which is just a get reqeust to the server which gets workouts from sever
  async function getWorkouts(){
    let response  = await fetch("/getWorkouts")
    let data = await response.json()
    setWorkouts(data)
    setView("prev")
  }
// load the page with previous workouts when the page is first loaded
  useEffect(() => {
    getWorkouts();
  }, []);

  // logic for what  the page should look like

  let content = null;
  if (view === "log") {
    // call the workoutfrom component and pass in a function throught the parameter called onSave
    content = <WorkoutForm onSave={saveWorkout} />;
  } else if (view === "prev") {
    content = <WorkoutLog workouts={workouts} />;
  }
  else if(view ==="groups"){
    content = <GroupbyMuslce/>;
  }
  else if(view ==="Search"){
    content = <SearchWorkout/>;
  }

  

  return (
    
    <div>
       {/* The page and how it looks and ouputs this is where we use state mangement to set the view based on the button that has been clicked */}
      <h1>Log your Workout</h1>
      


      <div id="logWorkoutDiv">
      <button onClick={logWorkout}>Log Workout</button>
      </div>

 {/* ViewPrev workout is a button as the component is simply just  a button where we pass the getWorkouts function to retrive from db*/}
      <div id="viewPrevWorkout">
        <h1>View previous Workouts</h1>
        <Workoutbutton btnFunc={getWorkouts}/>
      </div>

 {/* here if we click on the button the function that is passed is the set view function which changes the value of view which then changes what contenet is thus what is on the page */}

      <div id="groupByMuslce">
        <h1>View previous by Muscle Group</h1>
        <button onClick={() => { setView("groups") }}>View previous by Muscle Group</button>
      </div>



      <div id="searchWorkout">
        <h1>Search</h1>
        <button onClick={() => { setView("Search") }}>Search</button>
      </div>
      {content}
      

  
    </div>
    
  );
}

export default App;
