import React, { useContext } from 'react'
import ProductContext from './ProductContext'
import './SingleCard.css'

const SingleCard = ({ product }) => {
  const { data, setData } = useContext(ProductContext);

  const handleRemove = () => {
    const updated = data.filter((item) => item.id !== product.id);
    setData(updated);
  };

  return (
    <div className='parent'>
      <button className="close-btn" onClick={handleRemove}>✖</button>
      
      <div className="child-container">
        <div className="div-img"><p>Image</p></div>

        <div className="content">
          <p className='para'>{product.title.substr(0, 30)}</p>
          <p className='des'>Description: {product.body.substr(0, 150)}</p>
          <p className='user'>ID No.: {product.id}</p>
        </div>
      </div>
    </div>
  )
}

export default SingleCard;
