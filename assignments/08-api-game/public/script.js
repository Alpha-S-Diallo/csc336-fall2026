let compareDiv = document.querySelector("#compareDiv")
let divCardOne = document.createElement("div")
let divCardTwo = document.createElement("div")
let streakNum = document.querySelector("#streakNum")
// let nextButton = document.createElement("button")

divCardOne.classList.add("card")
divCardTwo.classList.add("card")

compareDiv.append(divCardOne)


compareDiv.append(divCardTwo)


// inner divs that hold the picture +
let pirateInfoOne = document.createElement("div")
let pirateInfoTwo = document.createElement("div")
divCardOne.append(pirateInfoOne)
divCardTwo.append(pirateInfoTwo)

// one "Higher" button under each card, made only once
let higherButtonOne = document.createElement("button")
let higherButtonTwo = document.createElement("button")
higherButtonOne.innerHTML = "Higher"
higherButtonTwo.innerHTML = "Higher"
higherButtonOne.classList.add("guess-btn")
higherButtonTwo.classList.add("guess-btn")
divCardOne.append(higherButtonOne)
divCardTwo.append(higherButtonTwo)


let allPirates = []
let p1      // pirate on the left card
let p2      // pirate on the right card
let streak = 0
let leaderBoard;

async function loadPirates(){
    let response = await fetch("/bounty")
    allPirates = await response.json()
    showTwo()   // show the first two right away
}


// pick two different random pirates and put them on the cards
function showTwo(){
    
    let i1 = Math.floor(Math.random() * allPirates.length)
    let i2 = Math.floor(Math.random() * allPirates.length)

    // keep picking until the second pirate is different from the first
    while (i2 === i1) {
        i2 = Math.floor(Math.random() * allPirates.length)
    }

    
    p1 = allPirates[i1]
    p2 = allPirates[i2]

    // here we are getting image from the charecter obj and adding it to frontned html

    pirateInfoOne.innerHTML = `<img src="${p1.characters.image_url}">`
    let name = document.createElement("h2")
    name.classList.add("pirate-name")
    name.innerHTML = p1.characters.name.en
    pirateInfoOne.append(name)

    pirateInfoTwo.innerHTML = `<img src="${p2.characters.image_url}">`
    let name2 = document.createElement("h2")
    name2.classList.add("pirate-name")
    name2.innerHTML = p2.characters.name.en
    pirateInfoTwo.append(name2)

//     if (questionCount === 5){
//         let body = document.querySelector("body")
//         let gameOver  = document.createElement("gameOverDiv")
//         body.append(gameOver)
//         gameOver.innerHTML="Game over your score is: " + streak
//     }
}


// button if clicked the right button to get bounty we update score and show another two pirate
// if wrong the game ends and we show the game over screen
higherButtonOne.addEventListener("click", ()=>{
    if(p1.amount>=p2.amount){
        streak = streak + 1
        streakNum.innerHTML = streak
        showTwo()
        
    }
    else{
        gameOver();
    }
    
})


higherButtonTwo.addEventListener("click", ()=>{
    if(p2.amount>=p1.amount){
        streak = streak + 1
        streakNum.innerHTML = streak
        showTwo()
        
    }
    else{
        gameOver()
    }

})

// game over function which clears the body and replaces it with game over to get user name 
// and then on save it will show the leaderboard

function gameOver(){
    let body = document.querySelector("body")
    body.innerHTML =""
    let gameDoneText = document.createElement("h2")
    gameDoneText.classList.add("pirate-name")
    gameDoneText.innerHTML = "Game Over! Your Streak: " + streak
    let nameInput = document.createElement("input")
    nameInput.type ="text"
    nameInput.id = "nameInput"
    nameInput.placeholder ="Enter Name to save Score"

    // button to save the score
    let saveButton = document.createElement("button")
    saveButton.innerHTML = "Save Score"
    saveButton.classList.add("save-btn")

    // put everything on the page
    body.append(gameDoneText)
    body.append(nameInput)
    body.append(saveButton)

    // once we click save we send that info to the server which sends it to mongo db
    saveButton.addEventListener("click", async()=>{
        let name =nameInput.value
        
        let response = await fetch("/scores",{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: name, score: streak})
             
        })

       let leaderBoardRes = await fetch("/leaderboard")
       let leaderBoard = await leaderBoardRes.json()


       let LeaderBoardList = document.createElement("ol")
       LeaderBoardList.classList.add("leaderboard")
       let body = document.querySelector("body")

       for(let rank of leaderBoard){
        let item = document.createElement("li")
        item.innerHTML = rank.name + " - " + rank.score
        LeaderBoardList.append(item)
    }

        body.append(LeaderBoardList)
    
    
        
       

    

})}


loadPirates()


// nextButton.addEventListener("click", showTwo)






// testing to see if it works
// nextButton.addEventListener("click", async ()=>{
//     let response = await fetch("/bounty") /// api call
//     let Bounty = await response.json();
    
//     divCardOne.innerHTML = `<img src="${Bounty[0].characters.image_url}">`
//     let name = document.createElement("h2")
//     name.classList.add("pirate-name")
//     name.textContent = Bounty[0].characters.name.en
//     divCardOne.append(name)
    
//     divCardTwo.innerHTML = `<img src="${Bounty[1].characters.image_url}">`
//     let name2 = document.createElement("h2")
//     name2.classList.add("pirate-name")
//     name2.textContent = Bounty[1].characters.name.en
//     divCardTwo.append(name2)
    
// })

