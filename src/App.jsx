import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { connect } from "react-redux";
import { setCurrentUser } from "./redux/user/user.actions";

import HomePage from "./pages/homepage/HomePage";
import Shop from "./pages/shop/Shop";
import Header from "./components/header/Header";
import SingInUp from "./pages/sign-in-up/SignInPage";
import Signup from "./components/sign-up/SignUp";
import CheckoutPage from "./pages/checkout/checkout";

function App({ setCurrentUser }) {
    // ✅ Restore user from localStorage on first app load
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }
    }, [setCurrentUser]);

    return (
        <div>
            <Header />
            <Routes>
                <Route exact path="/checkout" element={<CheckoutPage/>} />
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/signin" element={<SingInUp />} />
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </div>
    );
}

const mapDispatchToProps = (dispatch) => ({
    setCurrentUser: (user) => dispatch(setCurrentUser(user)),
});

export default connect(null, mapDispatchToProps)(App);
