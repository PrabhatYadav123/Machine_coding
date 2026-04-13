import React, { useEffect, useState } from "react";

const DebounceSearch=()=>{
const [query,setQuery]=useState('');
const [debounce,setDebounce]=useState(query);

useEffect(()=>{
    const timer=setTimeout(()=>{
        setDebounce(query);
    },500)

    return ()=> clearTimeout(timer);
},[query])

useEffect(()=>{
    if(debounce){
        //logic for api call with debouce value
        console.log("API call happened")
    }
},[debounce])

const handleChange=(e)=>{
    if(e.target.value){
        setQuery(e.target.value);
    }
}

    return (
        <div>
            <input type='text' placeholder="Search Here" onChange={handleChange} value={query}/>
        </div>
    );
}

export default DebounceSearch;