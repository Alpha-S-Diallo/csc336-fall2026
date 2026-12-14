function WorkoutForm(props){


    return (
        
        <form onSubmit={props.onSave}>
             {/*workout form which is just a form which takes in a  function "onSave" as a parameter to run once it is submitted it is passed in from app.jsx */}
        <select name="group">
            <option>Chest</option>
            <option>Back</option>
            <option>Legs</option>
            <option>Arms</option>
            <option>Core</option>
        </select>

        <input name="exercise" placeholder="Exercise" required />
        <input name="sets" type="number" min="1" placeholder="Sets" required />
        <input name="reps" type="number" min="1" placeholder="Reps" required />
        <input name="weight" type="number" min="0" placeholder="Weight (lbs)" required />
        <button>Save</button>
    </form>
    )
}

export default  WorkoutForm