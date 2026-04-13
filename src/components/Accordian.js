import { useState } from "react";

export const Accordian=()=>{
const data=["File1","File2","File3"];
const [active,setActive]=useState(null);

return (
    <div>
        {
            data.map((item,i)=>
            <div key={i}>
            <button onClick={()=>setActive(i===active?null:i)}>{item}</button>
            {active===i && <p>Content {i}</p>}
            </div>)
        }
    </div>
);
}