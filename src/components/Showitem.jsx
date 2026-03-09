import sty from './Showitem.module.css';
function Showitem({todoname,tododate,onbuttondeleteclick}) {
  return (
    <div className="container">
      <div className={`row ${sty.myrow} `}>
        <div className="col-6">{todoname}</div>
        <div className="col-4"> {tododate} </div>
        <div className="col-2">
          <button type="button" className={`btn btn-danger mybutton`} onClick={()=>onbuttondeleteclick(todoname)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default Showitem;
