import { useState } from 'react'
import cartIcon from '../assets/icons8-add-to-cart-50.png'
import '../App.css'


function Product({ id, img, title, cost, onClick}){
    return (
        <div className="product">
            <img className="product-img" src={img}></img>
            <p>{title}</p>
            <div className="product-info">
                <p>${cost}</p>
                <img src={cartIcon} onClick={() => onClick(id)} />
            </div>
        </div>
    )
}
export default Product;