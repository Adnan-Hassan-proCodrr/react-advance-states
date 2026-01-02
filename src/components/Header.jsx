import React, { useState } from 'react'
import Button from './Button'

const Header = () => {
    const [theme,setTheme] = useState(true);
    function handleTheme(){
        setTheme(!theme);
    }
  return (
    <header className={theme?"light":"dark"}>
      <h2><span><i>H</i></span>assan_<span><i>P</i></span>ro_<span><i>C</i></span>oder
      </h2>
      <Button btnText = {theme?"Light":"Dark"} btnTextColor={"red"}  onClick={handleTheme}/>
    </header>
  )
}

export default Header
