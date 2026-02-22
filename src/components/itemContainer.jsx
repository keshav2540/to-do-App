import Showitem from "./Showitem";
const ItemContainer=({item})=>{
    return(<>
      <div className="itemcontainer">
        {item.map(it=><Showitem todoname={it.name} tododate={it.date}></Showitem>)}
       </div></>);
  };
export default ItemContainer;