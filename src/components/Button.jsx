import React from 'react'

const Button = ({btnText,btnTextColor,onClick}) => {
  return (
    <button style={{color:btnTextColor}} onClick={onClick}>
   {btnText}
    </button>
  )
}

export default Button
