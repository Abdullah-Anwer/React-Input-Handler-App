import React, { useState } from 'react'



const Input = () => {

const [value,setValue] = useState('')

console.log(value);


  return (
    <div>
        <input onChange={(e) => setValue(e.target.value)}  type="text"  placeholder='hello'/>
    </div>
  )
}

export default Input