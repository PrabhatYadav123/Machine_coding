import './App.css';
import DebounceSearch from './components/Input';
import { InfiniteScroll } from './components/InfiniteScroll';
import { TodoApp } from './components/TodoApp';
import { Modal } from './components/Modal';
// import { useState } from 'react';
import { Accordian } from './components/Accordian';
import { Tab } from './components/Tab';
import { FormValidation } from './components/FormValidation';



function App() {
  // const [open,setOpen]=useState(false);
  return (
    <div className="App">
      {/* <DebounceSearch />
      <InfiniteScroll/> */}
      {/* <TodoApp /> */}
     {/* {!open && <button onClick={()=>setOpen(true)}>Open</button>}
     {open && <Modal onClose={()=>setOpen(false)}/>} */}
      {/* <Accordian/> */}
      {/* <Tab/> */}
      <FormValidation/>
    </div>
  );
}

export default App;
