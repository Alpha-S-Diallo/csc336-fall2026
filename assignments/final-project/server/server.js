import express from "express";
import "dotenv/config"; 
import { MongoClient } from "mongodb";

const app = express();

app.use(express.static("public"));
app.use(express.json());
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

// connecting to the database in this case it is called track
let database = client.db("Workouts")
let track = database.collection("track")


const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));



// pos endpoint which client reaches to insert a workout into the db
app.post("/saveWorkout",async (req,res)=>{

    let workout = req.body;

    let workoutGroup = workout.group;
    let exercise = workout.name;
    let sets = Number(workout.sets);
    let reps = Number(workout.reps);
    let weight = Number(workout.weight);
    let date = new Date().toLocaleDateString();
    await track.insertOne({ group: workoutGroup, name: exercise, sets: sets, reps: reps, weight: weight, date: date });    
    res.json({ message: "saved" });
  });

// post endpoint which client reaches if it wants to find a specefic workout from the database 
// we send a value like a muscle group e.g chest and then pass that data onto mondodb which returns the info about that muslcgroup
  app.post("/getMuscleByGroup",async (req,res)=>{
    let value = req.body.value
        // getting workouts and sort by weight lifted
    let valueWorkouts = await track.find({group:value}).sort({weight:-1}).toArray()
   //takes all the workouts for one muscle group makes one pile per exercise does the math for each pile and sends the results to client
   let totalVolume =   await track.aggregate([
        {$match:{group:value}},
        { $group: { _id: "$name", total: { $sum: { $multiply: [ "$reps" , "$weight" , "$sets" ] }  }, max:{ $max:"$weight" }}},
        { $sort: { total: -1 } }]).toArray()

    res.json({ workouts: valueWorkouts, totals: totalVolume })

  })





app.get("/getWorkouts", async(req,res)=>{

    let workout = await track.find().toArray()
    
    
    res.json(workout)
})


app.post("/Search",async (req,res)=>{

    let value = await req.body.val
    let searchVal = await track.find({name:{$regex: value, $options: "i" } }).toArray()
    
    res.json(searchVal)

})