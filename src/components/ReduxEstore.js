import { Route, Routes } from "react-router";
import ProductList from "./ProductList";
import Checkout from "./Checkout";
import Header from "./Header";

const ReduxEstore = () => {
    return (
        <>
            <Header />
            <Routes>
                <Route index element={<ProductList />} />
                <Route path="checkout" element={<Checkout />} />
            </Routes>
        </>
    );
};

export default ReduxEstore;
