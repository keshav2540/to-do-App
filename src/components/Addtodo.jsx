function Addtodo(){
 return(
  <>
   <div class="container text-center">
  <div class="row myrow">
          <div class="col-6">
            <input type="text" placeholder="Enter Todo here"></input>
          </div>
          <div class="col-4">
            <input type="date" placeholder="Enter Todo here"></input>
          </div>
          <div class="col-2">
            <button type="button" class="btn btn-success mybutton">
              Add
            </button>
          </div>
        </div>
       </div>
  </>
 ) 
}
export default Addtodo;