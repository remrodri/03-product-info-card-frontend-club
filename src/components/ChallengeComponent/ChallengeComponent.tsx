import styles from "./ChallengeConponent.module.css";
import headPhone from "../../assets/headphone.png";
import heart from "../../assets/heart.png";
import cart from "../../assets/shopping-cart.png";

const ChallengeComponent: React.FC = () => {
  return (
    <div className={styles.Card}>
      <div className={styles.imageContainer}>
        <img src={headPhone} alt="headPhone" />
      </div>
      <div className={styles.infoContainer}>
        <span className={styles.Chip}>Free shipping</span>
        <h1 className={styles.title}>
          Razer Kraken Kitty Edt Gaming Headset Quartz
        </h1>
        <span className={styles.oldPrice}>1 599,-</span>
        <span className={styles.newPrice}>799,-</span>
        <span className={styles.offer}>
          The offer is valid until April 3 or as long as stock lasts!
        </span>
        <button className={styles.addToCartButton}>Add to cart</button>
        <div className={styles.stockContainer}>
          <div className={styles.greenDot}></div>
          <span className={styles.stockText}>50+pcs. in stock</span>
        </div>
        <div className={styles.buttonContainer}>
          <button className={styles.addToCartButton2}>
            <img className={styles.cartIcon} src={cart} alt="cart" />
            Add to cart
          </button>
          <button className={styles.addToWishlistButton}>
            <img className={styles.heartIcon} src={heart} alt="heart" />
            Add to wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChallengeComponent;
