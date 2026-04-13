import { useState } from "react";

export const Tab=()=>{
    const Tab=["Tab1","Tab2","Tab3"];
    const [index,setInDex]=useState(0);
    return (   
    <div>
     {
        Tab.map((item,i)=><button key={i} onClick={()=>{setInDex(i)}}>{item}</button>)
     }   
        <div>Content {index}</div>
    </div>
    );
}

