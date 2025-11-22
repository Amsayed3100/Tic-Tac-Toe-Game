import { useState } from "react";
import Square from "./Square";

function calculatewinner(square){
   const lines=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
   ];
   for(let i=0;i<lines.length;i++){
    const [a,b,c]=lines[i];
   if(square[a] && square[a]===square[b] && square[a]===square[c]){
    return square[a];
   }
  
  }

   return null;

}


  
export default function Board({xisnext,square,onhandlplay}){

  const winner=calculatewinner(square);
  const status=winner?`Winner is : ${winner}`:`Next player is :${xisnext}`;
  function onhandle(i){
        if(square[i] || calculatewinner(square)) return;
        const nextSquares=square.slice();
        if(xisnext)nextSquares[i]='X';
        else nextSquares[i]='O';
        onhandlplay(nextSquares);
       }
  return(
    <div> 
      <h1 className="text-small font-bold">{status}</h1>
    <div className="flex"> 
     <Square value={square[0]} handle={()=>onhandle(0)}/>
     <Square value={square[1]} handle={()=>onhandle(1)}/>
     <Square value={square[2]} handle={()=>onhandle(2)}/>
  </div>
     <div className="flex"> 
     <Square value={square[3]} handle={()=>onhandle(3)}/>
      <Square value={square[4]} handle={()=>onhandle(4)}/>
       <Square value={square[5]} handle={()=>onhandle(5)}/>
     </div>
      
      <div className="flex">
          <Square value={square[6]} handle={()=>onhandle(6)}/>
         <Square value={square[7]} handle={()=>onhandle(7)}/>
        <Square value={square[8]} handle={()=>onhandle(8)}/>
    </div>
</div>   

  )

}