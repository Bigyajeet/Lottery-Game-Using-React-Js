import { useState } from "react";
import { genNum,sum } from "./helper";
import Ticket from "./Ticket";



export default function Lottery({n=3,winningSum=15}){
    let [ticket,setTicket]=useState(genNum(3));
    let whoIswinning=sum(ticket) === winningSum;

    let buyTicket=()=>{
        setTicket(genNum(3));
    }
    return(
      <div>
        <h1>Game Begins</h1>
        <div className="lottery">
        <Ticket ticket={ticket}/>
         
        </div>
        <br></br>
        <button onClick={buyTicket}>Buy New Ticket</button>
        <h3 >{whoIswinning && "Congratulations you won"}</h3>
      </div>
    )
}