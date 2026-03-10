import  React,{ useState} from "react";
function counter(){
  const [count,setCount] = useState(0);
  return(
    <>
    <div>
     <p>count :{count} </p>
      <button onClick={()=>setCount(count+1)}>increase</button>
    </div>
    <h1>this program is written by gowtham</h1>
    padding: 10px;
    </>
  );
}
export default counter;