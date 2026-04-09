 import './App.css'

import LudoBoard from './LudoBoard'
// import TodoList from './TodoList'
import Lottery from './Lottery' 
// import TicketNum from './TicketNum'
import Ticket from './Ticket'
import {sum} from './helper'


function App() {

  let winCondition = (ticket) =>{
    // return sum(ticket) === 15
    return ticket[0] === 0
    return ticket.every((num)=> num === ticket[0])
  }
 

  return (
    <>
    
          {/* <Ticket ticket = {[0,1,2]}/>
          <Ticket ticket = {[0,1,2,3,4]}/>
          <Ticket ticket = {[0,1,2,3,4]}/>
           */}
           <Lottery n={3} winCondition={winCondition}/>
          
              </>
  )
}

export default App
