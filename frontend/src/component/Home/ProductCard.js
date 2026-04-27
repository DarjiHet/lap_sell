// import React from "react";
// import { Link } from "react-router-dom";
// import {Rating} from "@material-ui/lab";

// const ProductCard = ({product}) => {
//     const options = {
//         edit: false,
//         color: "rgba(20,20,20,0.1)",
//         activeColor: "tomato",
//         size: window.innerWidth < 600 ? 20 : 25,
//         value: product.rating,
//         isHalf: true,


//         size: "large",
//         value: product.ratings,
//         readOnly: true,
//         precision: 0.5,
//     };
//     return (
//         <Link className="productCard" to={`/product/${product._id}`}>
//             <img src={product.images[0].url} alt={product.name}/>
//             <p>{product.name}</p>
//             <div>
//               <Rating {...options} />  <span className="productCardSpan">({product.numOfReviews} Reviews)</span>
//             </div>
//             <span>{`₹${product.price}`}</span>
//         </Link>
//     );
// };

// export default ProductCard;



import React from "react";
import { Link } from "react-router-dom";
import { Rating } from "@material-ui/lab";

const ProductCard = ({ product }) => {
  const options = {
    size: "large",
    value: product.ratings,
    readOnly: true,
    precision: 0.5,
  };

  // Check if product and product.images exist and have at least one element
  const isValidProduct =
    product &&
    Array.isArray(product.images) &&
    product.images.length > 0;

  return (
    <Link className="productCard" to={`/product/${product._id}`}>
      {/* Check if product.images[0] exists before accessing its properties */}
      {isValidProduct && (
        <>
          <img src={product.images[0].url} alt={product.name} />
          <p>{product.name}</p>
          <div>
            <Rating {...options} />{" "}
            <span className="productCardSpan">
              ({product.numOfReviews} Reviews)
            </span>
          </div>
          <span>{`₹${product.price}`}</span>
        </>
      )}
    </Link>
  );
};

export default ProductCard;
