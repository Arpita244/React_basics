import React from "react";
function Greet({name}){
    return <h1>Hello {name}</h1>

}
function App ({name}){
    return (
      <div>
        <Greet name = 'Arpita'/>
        <Greet name = 'Sanchit'/>
      </div>
    )

}
export default App;