import express from "express";
import "dotenv/config";              
import { MongoClient } from "mongodb"; 


let app = express();
let port = process.env.PORT || 3000;
app.use(express.static("public"));
app.use(express.json());
let Bounties = []


let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");


let database = client.db("gameDB")
let scores = database.collection("scores")


// post endpoint where the client sends a score and we save that into our db

app.post("/scores", async (req,res)=>{
    let name = req.body.name
    let score = Number(req.body.score)

    await scores.insertOne({"name":name, "score":score})

    res.json({ saved: true })
})

// getting back the db data from mongodb and sorting in order to get the 10 ten scores
app.get("/leaderboard", async (req, res) => {
    let top10 = await scores.find().sort({ score: -1 }).limit(10).toArray()
    res.json(top10)
})

// api function call in order to get values from onePiece API
async function call(){
let bountyResponse = await fetch("https://www.onepieceapi.com/api/bounties")
let BountyResponseJson = await bountyResponse.json()
//console.log(BountyResponseJson)

// getting API results and storing this in a list on the server
    for(let pirate of BountyResponseJson){
        Bounties.push(pirate)
    }

}

// keep only the pirates that actually have a picture
function cleanupAPI(){

    let BountiesWithImg = Bounties.filter(p => p.characters && p.characters.image_url)
    return BountiesWithImg
}
await call()
Bounties = cleanupAPI()

// api endpoint for bounty if we hit ths endpoint we just send back bounties is json
app.get("/bounty", (req,res)=>{
    res.json(Bounties)
})




app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})
