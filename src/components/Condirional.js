import React from 'react'



const Condirional = () => {

function  Mygender(props)
{
    if(props.gender=="male"){
      return  <h1>Male</h1>
    }
    else if(props.gender=="female"){
        return  <h1>Female</h1>   
    }
    else{
      return  <h1>Others</h1>
    }
}


  return (
    <div>
      <Mygender gender="female"/>
    </div>
  )
}

export default Condirional
