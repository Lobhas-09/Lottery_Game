import {useState} from "react";
// import './Lottery.css'
import { genTicket , sum } from "./helper";
import Ticket from "./Ticket";


export default function Lottery({n=3, winCondition}){
    let [ticket , setTicket ] = useState(genTicket(n));
    let isWinning =  winCondition(ticket);
    let buyTicket = () =>{
        setTicket(genTicket(n))
    }
    return(
        <div>
           
            <div className="ticket" style={{backgroundColor: isWinning ? "green" : "transparent"}}>
                                 <h1>Lottery Game</h1>
           <Ticket ticket={ticket}/>
              <div > <button onClick={buyTicket} style={{ backgroundColor: "green", color: "yellow", padding: "10px 15px", border: "5px solid red", borderRadius: "8px"  }} >Buy New Ticket</button></div>
             
 <h3 >{isWinning && "Congratulations , you won !"}</h3>
            </div>
           
            </div>
    )
}