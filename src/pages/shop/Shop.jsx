import React from 'react';
import SHOP_DATA from "./shop.data";
import Preview from "../../components/preview-collection/Preview";
import '../../components/preview-items/collection-item.styles.scss'
import '../../components/preview-items/collection-preview.styles.scss'
function Shop() {
    const collections = SHOP_DATA;

    return (
        <div className='shop-page'>
            {collections.map(({ id, ...otherCollectionProps }) => (
                <Preview key={id} {...otherCollectionProps} />
            ))}
        </div>
    );
}

export default Shop;
