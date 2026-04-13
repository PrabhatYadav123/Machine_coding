import { useEffect } from "react"

export const Modal=({onClose})=>{

    useEffect(()=>{
        const handleEscap=(e)=>{
            if(e.key=="Escape") onClose()
        }

        window.addEventListener("keydown",handleEscap)
    },[onClose])
    return (
    <div><div onClick={onClose} className="modal">
        <div onClick={(e)=>e.stopPropagation()} className="content">
            Modal Content
            <button onClick={onClose}>Close</button>
           </div>

    </div>
    </div>)
}


