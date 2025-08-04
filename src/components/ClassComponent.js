import React, { Component } from 'react'

class  Myclass extends Component{
   render()
   {
      return <h1 style={{color:'azure',textAlign:'center',border:'2px solid black',margin:0,backgroundColor:'black',}}>Class component used by Vaibhavi</h1>
   }
}


const ClassComponent = () => {
  return (
    <div>
      <Myclass/>
    </div>
  )
}

export default ClassComponent
