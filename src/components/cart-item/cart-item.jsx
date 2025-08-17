import './cart-item.scss'

const CarItem = ({item: {imageUrl, price, name, quantity}}) => (
    <div className="cart-item">
        <img src={imageUrl} alt={name} />
        <div className="item-details">
            <span className="name">{name}</span>
            <span className="price">
                {quantity} x GHC{price}</span>

        </div>

    </div>
)



export default CarItem;
