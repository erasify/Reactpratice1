import { useState } from "react";

const [name,setName] = useState("")
function Handlevent(){
  return alert("the button was clicked")
}
function Onsubmit(e){
  return setName(e.target.value);
}

function App(){

  
  return(
    <div>
      <button onClick={Handlevent}>click</button>
      <><input type="number"  onChange={Onsubmit}/></>

      <h1>{name}</h1>
    </div>
  )
}

export default App;