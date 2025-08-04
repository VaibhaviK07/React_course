import React from 'react'
import img1 from '../assets/images/tiger.jpeg'
import img2 from '../assets/images/Elephant.jpeg'
import img3 from '../assets/images/Parrot.jpeg'
import img4 from '../assets/images/dog.jpeg'
const JsxExample = () => {
  return (
    // <>
    //   <h1>My JSX component</h1>
    //   <p>
    //     JSX stands for javascript xml. <br/>
    //     JSX is generally used to store data which embed html
    //     body inside a javascript
    //   </p>
    // </>

<div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={img1} className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src={img2} className="d-block w-100" alt="..." />
    </div>
    <div className="carousel-item">
      <img src={img3} className="d-block w-100" alt="..." />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>

  )
}

export default JsxExample
