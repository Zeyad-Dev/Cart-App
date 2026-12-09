import { Button, Container } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import "./ViewDetails.css";
import { useDispatch } from "react-redux";
import { addToCart } from "../rtk/cart-slice";
import products from "../data/products.json";

function ViewDetails() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <Container className="details-contnet">
        <h2>Product not found</h2>
        <Link to="/" className="btn btn-danger">
          Back to products
        </Link>
      </Container>
    );
  }
  return (
    <div className="details">
      <div className="container">
        <div className="image">
          <img
            src={`${process.env.PUBLIC_URL}${product.image}`}
            alt={product.title}
          />
        </div>
        <div className="body">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <div>
            <span>Price: {product.price} $</span>
            <Button
              variant="success"
              onClick={() => dispatch(addToCart(product))}
            >
              Add To Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ViewDetails;
