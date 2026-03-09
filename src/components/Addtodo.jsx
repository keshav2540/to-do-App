import { useState } from "react";
import sty from "./Addtodo.module.css"
function Addtodo({onenewitem}){
  const [todoname,settodoname]=useState();
  const [tododate,settododate]=useState();

   const handlenamechange=(event)=>{
   settodoname(event.target.value);
   } 
   const handledatechange=(event)=>{
    settododate(event.target.value);
   } 
   const handleaddbuttonclick=()=>{
    onenewitem(todoname,tododate);
    settododate("");
    settodoname("");
   
   };

   return(
  <>
   <div className="container text-center">
  <div className={` ${sty.myrow} row `}>
          <div className="col-6">
            <input className={sty.inputbutton} type="text" placeholder="Enter Todo here"
            value={todoname}
            onChange={handlenamechange}></input>
          </div>
          <div className="col-4">
            <input className={sty.inputbutton} type="date" placeholder="Enter Todo here"
            value={tododate}
            onChange={handledatechange}></input>
          </div>
          <div className={`mybutton col-2`}>
            <button type="button"  onClick={handleaddbuttonclick} className="btn btn-success mybutton">
              Add
           </button>
          </div>
        </div>
       </div>
  </>
 ) 
}
export default Addtodo;