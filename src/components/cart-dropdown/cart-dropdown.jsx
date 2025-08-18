import './cart-dropdown.scss';
import CartItem from "../cart-item/cart-item";

import { useNavigate } from "react-router-dom";
import {connect} from "react-redux";
import { selectCartItems} from "../../redux/cart/cart.selectors";
import {toggleCartHidden} from "../../redux/cart/cart.action";
const CartDropdown = ({cartItems, dispatch}) => {
    const navigate = useNavigate();
    return (


        <div className='cart-dropdown'>
            <div className='cart-items'>
                {


                    cartItems.length ?

                        cartItems.map(cartItem => (
                            <CartItem key={cartItem.id} item={cartItem}/>))
   

                        :
                        (<span className='empty-message'>Your cart is  empty.</span>)

                }
            </div>
            <button onClick={() => {
                navigate("/checkout");
                dispatch(toggleCartHidden());

            }} className='submit-btn'>GO TO CHECKOUT</button>
        </div>

    )
}
const mapStateToProps = (state) => ({
    cartItems: selectCartItems(state),
})

export default connect(mapStateToProps)(CartDropdown);