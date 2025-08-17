import '../App.css'
import Product from './Product'

function Products({ productList, onProductClick }){
return (
        <div className="product-grid">
        {productList.map((product) => (
            <Product
            key={product.id}
            id={product.id}
            img={product.img}
            title={product.name}
            cost={product.cost}
            onClick={onProductClick}
            />
        ))}
        </div>
  );
}   
export default Products;