/*
Props is used to pass information to main component function 
using root file when we render it passing arguments to the given
props.
*/

import React from 'react'

const PropsExample = (props) => {
  return (
    <div>
        <h1>Name {props.name} Age: {props.age}</h1>
    </div>
  )
}

export default PropsExample;
