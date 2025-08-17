import { Link, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';

import { ReactComponent as Logo } from "../../assets/084 crown.svg";
import {createStructuredSelector} from "reselect";
import {logout} from "../../services/api";
import {setCurrentUser} from "../../redux/user/user.actions";
import CartIcon from "../cart-icon/cart-icon";
import CartDropdown from "../cart-dropdown/cart-dropdown";
import {selectCartHidden} from "../../redux/cart/cart.selectors";
import {selectCurrentUser} from "../../redux/user/users.selectors";

const Header = ({ currentUser, setCurrentUser, hidden }) => {
    const navigate = useNavigate();



    const handleLogout = async () => {
        try {
            // API logout request
            await logout();

            // Clear storage
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            // Update Redux state
            setCurrentUser(null);

            // Redirect
            navigate("/signin");
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    return (
        <div className="header">


            <div className='options'>
                {currentUser ? (
                    <>
                        <Link className='logo-container' to="/">
                            <Logo className="logo" />
                        </Link>
                        <span className="option">Hello, {currentUser.full_name}</span>
                        <Link className='option' to='/shop'>SHOP</Link>
                        <CartIcon></CartIcon>
                        {
                            hidden ? null:
                                <CartDropdown/>
                        }
                        <span
                            className="option"
                            style={{ cursor: 'pointer' }}
                            onClick={handleLogout}
                        >
                            Log-out
                        </span>
                    </>
                ) : (
                    <Link className='option' to='/signin'>Sign-in</Link>
                )}
            </div>


        </div>
    );
};

const mapStateToProps = createStructuredSelector({
    currentUser:  selectCurrentUser,
    hidden: selectCartHidden,
});

const mapDispatchToProps = dispatch => ({

    setCurrentUser: user => dispatch(setCurrentUser(user)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Header);
