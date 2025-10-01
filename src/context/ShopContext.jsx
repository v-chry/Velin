import React, { createContext } from "react";
import Shopcategory from "../pages/Shopcategory";
import all_product from '../components/assets/all_product_data/all_product'

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
    const contextValue = {all_product};
    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;