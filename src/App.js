import React from "react";
import LikeButton from './setcounter'
function Greet({name}){
    return <h1>Hello {name}</h1>

}
function App ({name}){
    return (
      <div>
        <Greet name = 'Arpita'/>
        <Greet name = 'Sanchit'/>
        <LikeButton />
      </div>
    )

}
export default App;