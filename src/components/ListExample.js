import React from 'react'
import { type } from '../../node_modules/@parcel/watcher/index.d';

const ListExample = () => {

    function MyFlavour()
    {
        return(
        <>
           <ul>
            <li>Butterscotch</li>
            <li>Chocolate</li>
            <li>Vanilla</li>
            <li>Strawberry</li>
           </ul>

           <input type='radio'/><label>Butterscotch</label>
           <input type='radio'/><label>Chocolate</label>
           <input type='radio'/><label>Vanilla</label>
           <input type='radio'/><label>Strawberry</label>

        </>
        )
    }

  return (
    <div>
      
    </div>
  )
}

export default ListExample
