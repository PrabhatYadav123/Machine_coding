import { useCallback, useRef, useState } from "react"


export const InfiniteScroll = () => {
    const [item, setItem] = useState(Array.from({ length: 30 }));
    const observer = useRef();

    //main logic
     const lastRef=useCallback((node)=>{
        if(observer.current) observer.current.disconnect();

        observer.current=new IntersectionObserver((entries)=>{
            if(entries[0].isIntersecting){
                setItem((prev)=>[...prev, ...Array.from({length: 10})])
            }
        })
        if(node){
            observer.current.observe(node)
        }
     },[])

    return (<div className="parent">

        {
            item.map((value, i) => 
            <div 
             className='item'
             key={i}
             ref={i===item.length-1 ? lastRef:null}>
                Item {i}
                </div>
                )
        }
    </div>)
}

