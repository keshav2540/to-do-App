import Addtodo from "./components/Addtodo";
import Appname from "./components/Appname";
import ItemContainer from "./components/itemContainer";
import Welcome from "./components/welcome"
import "./App.css";
import { useState } from "react";
function App() {
  let intialvalues = [];
  let [items, setitems] = useState(intialvalues);
  const onbuttonaddclick = (nam, dat) => {
    setitems([...items, { name: nam, date: dat }]);
  };

  const onbuttondeleteclick = (nam) => {
    const newitems =items.filter(item=>item.name!=nam);
    setitems(newitems);
  };

  return (
    <center className="todocontainer">
      <Appname />
      <Addtodo onenewitem={onbuttonaddclick} />
     {items.length ===0 &&<Welcome></Welcome>}
      <ItemContainer
        item={items}
        onbuttondeleteclick={onbuttondeleteclick}
      ></ItemContainer>
    </center>
  );
}
export default App;
