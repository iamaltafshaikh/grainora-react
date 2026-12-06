
import { ArrowUpRight } from 'lucide-react';
import { products } from '../data/products';

function Products() {
  return (
    <section className="products section-padding" id="products">
      <div className="products-container">

        <div className="products-heading">
          <div>
            <span className="section-tag">OUR PRODUCT RANGE</span>
            <h2>
              Quality Grains for
              <span> Every Need.</span>
            </h2>
          </div>

          <p>
            Explore our range of foodgrains, carefully sourced
            to support businesses, wholesalers and bulk buyers.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />
                <span className="product-tag">
                  {product.tag}
                </span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <a href="#contact">
                  Enquire Now
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;
