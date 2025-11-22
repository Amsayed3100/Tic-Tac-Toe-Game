import Board  from "./Board"
import {useState} from "react";
export default function Game(){ 

     const [cuurentmove,setcurrentmove]=useState(0);
     const [history,sethistory]=useState([[]]);
     const [xisnext,setxisnext]=useState("true");
     const currentsqures=history[cuurentmove];

     function handleplay(nextSquares){
       setxisnext(!xisnext);
       const nexthistory=[...history.slice(0,cuurentmove + 1),nextSquares];
       sethistory(nexthistory);
       setcurrentmove(nexthistory.length - 1);      
     }

     function jumpto(nextmove){
        setcurrentmove(nextmove);
        setxisnext(nextmove % 2 === 0);
        
     }
     const diffentmoves=history.map((square,move)=>{
        let description;
        if(move==0){
          description=`Go to the start Game`;
        }else{
           description=`Go to the move#${move}`;
        }

        return(
        <li key={move}>
          <button className="font-bold border-2 rounded bg-cyan-300 mt-1.5" onClick={()=>jumpto(move)}>{description}</button>
        </li>
        )
     })

    return(
   <div className="flex justify-center mt-7">
    
   <div className="mr-10">
    <Board xisnext={xisnext} square={currentsqures} onhandlplay={handleplay}/>
   </div>

   <div>
    <ol>{diffentmoves}</ol>
   </div> 
   </div>

)
}