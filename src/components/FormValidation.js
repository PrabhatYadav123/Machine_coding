import { useState } from "react";


export const FormValidation = () => {

    const fields=[{name:"name",placeholder:"Name",type:"text"},
                  {name:"email",placeholder:"Email",type:"email"},
                  {name:"password",placeholder:"Password",type:"password"},
                  {name:"phone",placeholder:"Phone",type:"number"},
                  {name:"address",placeholder:"Address",type:"text"},
                  {name:"city",placeholder:"City",type:"text"},
                  {name:"state",placeholder:"State",type:"text"},
                  {name:"zip",placeholder:"Zip",type:"number"},
                  {name:"country",placeholder:"Country",type:"text"},
                  ];
    const initialState=fields.reduce((acc,field)=>{
        acc[field.name]="";
        return acc;
    },{});
const [error,setError]=useState(initialState);
const [details,setDetails]=useState(initialState);

    const handleSubmit=(e)=>{
        e.preventDefault();
       
        const newError={
        }
       fields.forEach(field=>{
        if(!details[field.name]){
            newError[field.name]=`${field.placeholder} is required`;
        }
       })
       setError(newError);
       const hasError=Object.values(newError).some(error=>error!='');       
       if(hasError){
            return;
        }
        console.log("Form details submitted successfully",details);
    }


    const handleChange=(e)=>{
        const {name,value}=e.target;
        setDetails((prev)=>({...prev,[name]:value}));

        setError((prev)=>({...prev,[name]:''}));
    }
  return <div>
    
    <form className="form" onSubmit={handleSubmit}>
    <div>Form Validation</div>
        {fields.map((field)=>(
            <div key={field.name}>
                <div>
                {/* <label htmlFor={field.name}>{field.placeholder}</label> */}
                <input className="input" type={field.type} placeholder={field.placeholder} name={field.name} onChange={handleChange} value={details[field.name]} />
                {error[field.name] && <p className="error">{error[field.name]}</p>}
                </div>
            </div>
        ))}
        <button className="button" type="submit">Submit</button>
    </form>
  </div>;
};

