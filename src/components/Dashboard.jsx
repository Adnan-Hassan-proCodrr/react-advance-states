import React, { useState } from 'react'
import Counter from './Counter'
import ToggleText from './ToggleText'
import InputTracker from './InputTracker'
import Button from './Button'

const Dashboard = () => {
    const [toggle,setToggle] =useState(true);
    const [count, setCount] = useState(0);
    const [text,setText] = useState("");

 // increment value
    function incrementCount(){
        setCount(count+1)
    }
// decrement value 
    function decrementCount(){
        setCount(count-1)
    }
 // reset the value to 0 zero
    function resetCount(){
        setCount(0)
    }
// toggle Text Hide or SHow
     function handleToggle(){
        setToggle(!toggle);
    }


    // input value toggling
      function handleInput(e){
        setText(e.target.value )
    }
    // reset all states

    function resetAllStates(){
        setText( "");
        setCount(0);
        setToggle(true);
    }
  return (
    <div className='dashboard'>
    <h1>HASSANPROCODER <i>DashBoard</i></h1>
      <Counter count ={count} 
      
      onIncrement={incrementCount}
      onDecrement ={decrementCount}
      onReset={resetCount}/>


      <ToggleText  ToggleText={handleToggle} isVisible={toggle}/>
      <InputTracker handleInput={handleInput} text = {text}/>

      <Button btnText ="Reset" onClick={resetAllStates} />
    </div>


  )
}

export default Dashboard
