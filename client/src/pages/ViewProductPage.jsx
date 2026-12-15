import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const [product, setProduct] = useState({});
  const params = useParams();
  const navigate = useNavigate();

  const getProductById = async () => {
    const response = await axios.get(`http://localhost:4001/products/${params.productId}`);
    setProduct(response.data.data);
  };

  useEffect(() => {
    getProductById();
  }, []);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Name: {product.name}</h2>
        <p>Description: {product.description}</p>
        <p>Price: {product.price}</p>
        
      </div>
      <button onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
