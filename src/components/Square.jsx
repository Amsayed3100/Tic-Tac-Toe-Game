export default function Square({value,handle}){
  return(
  
     <button className="w-12 h-12 border font-bold "onClick={handle}>{value}</button>

  )
}
