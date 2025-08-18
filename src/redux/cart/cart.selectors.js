import {createSelector} from "reselect";

// state.cart will send me to the cart reducer.
// with has two different states... (hidden and cartItems)
const selectCart = state => state.cart;

export const selectCartHidden = createSelector(
    [selectCart],
    cart => cart.hidden,
)

// all the two states have been pushed to 'selectCart' above
// but I just need one of them.. which is cartItems
export const selectCartItems = createSelector(
    [selectCart],
    cart => cart.cartItems,
    );
// remember all the states are in the [selectCart]
{ /*
    so now [selectCart] is an object with two states. represented this way:

    selectCart : {
    hidden : true,
    cartItems: [],
    }
    and now cart is the same as selectCart. so doing cart.cartItems   is same as selectCart.cartItems
    therefore selectCartItems contains one state... which is cartItems

*/ }


// summing up quantites in selectCartItems
export const selectCartItemsCount = createSelector(
    [selectCartItems],
    cartItems => cartItems.reduce((accumulatedQuantity,cartItem) => accumulatedQuantity + cartItem.quantity, 0),

    );


export const selectCartTotal = createSelector(
    [selectCartItems],
    cartItems => cartItems.reduce((accumulatedQuantity,cartItem) => accumulatedQuantity + cartItem.quantity * cartItem.price, 0),

)