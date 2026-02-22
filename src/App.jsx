import Addtodo from "./components/Addtodo";
import Appname from "./components/Appname";
import ItemContainer from "./components/itemContainer";
import "./App.css";
function App() {
  const items=[{
    name:'Buy-milk',
    date:'4/10/23'
  },{
    name:'go to College',
    date:'4/10/20'
  },{
    name:'go to sleep',
    date:'4/10/20'
  },{
    name:'Take a bath',
    date:'4/10/20'
  }]
  return (
    <center className="todocontainer">
      <Appname/>
       <Addtodo/>
     <ItemContainer item={items}></ItemContainer>
    </center>
  );
}
export default App;
