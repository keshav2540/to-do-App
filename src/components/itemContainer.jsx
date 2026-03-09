import Showitem from "./Showitem";
import Sty from './itemContainer.module.css';
const ItemContainer=({item,onbuttondeleteclick})=>{
    return(<>
      <div className={Sty.itemcon}>
        {
        item.map(it=><Showitem key={item.name} todoname={it.name} tododate={it.date} onbuttondeleteclick={onbuttondeleteclick}></Showitem>)
        }
       </div></>);
  };
export default ItemContainer;