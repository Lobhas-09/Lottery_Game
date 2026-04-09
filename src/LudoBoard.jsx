import { useState } from "react"

export default function LudoBoard(){
    let[moves , setMoves ] = useState({blue : 0 , red : 0 , yellow: 0 , green : 0})
    let [arr , SetArr] = useState(["no moves"])

    let updateBlue = () => {
       
        setMoves((prevMoves) => {
            return { ...prevMoves , blue : prevMoves.blue + 1}
        })
        SetArr((prevArr)=> [...prevArr , "blue moves"])
        console.log(arr)
    }
    let updatered = () => {
        console.log(`movers.red = ${moves.red}`)
        setMoves((prevMoves) => {
            return { ...prevMoves , red : prevMoves.red + 1}
        })
    }
    let updateyellow = () => {
        console.log(`movers.yellow = ${moves.yellow}`)
        setMoves((prevMoves) => {
            return { ...prevMoves , yellow : prevMoves.yellow + 1}
        })
    }
    let updategreen = () => {
        console.log(`movers.green = ${moves.green}`)
        setMoves((prevMoves) => {
            return { ...prevMoves , green : prevMoves.green + 1}
        })
    }
   
    return(
        <div><p> Game Begins</p>
        <div className="board"> 
            <p>Blue mover = {moves.blue}</p>
            <button style={{backgroundColor : "blue"}} onClick={updateBlue}>+1</button>
            <p>Yellow mover ={moves.yellow} </p>
            <button  style={{backgroundColor : "yellow" , color:"black"}} onClick={updateyellow}>+1</button>
            <p>Green mover ={moves.green} </p>
            <button  style={{backgroundColor : "Green"}}onClick={updategreen}>+1</button>
            <p>Red mover ={moves.red} </p>
            <button  style={{backgroundColor : "red"}}onClick={updatered}>+1</button>
        </div>
        </div>
    )
}