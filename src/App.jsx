// function Student (props){
  
//     return (
//         <div className="student-card">
//             <p> Name: {props.name}</p>
//             <p> Age: {props.age}</p>
//             <p>Student: {props.isStudent ? "Yes" : "No"}</p>

//         </div>
      
//     )
// }
// export default Student;
import { useState } from "react";
function App() {
    let [fruits, setFruits] = useState("Apple");
     const changeFruit = () => {
        setFruits("Banana");
     }
  return ( 
    <div>
        <h1>state is react</h1>
 <h1>{fruits}</h1>
 <button onClick={changeFruit}>change is fruit </button>
 </div>
  )
}

export default App;