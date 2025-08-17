import './collection-item.styles.scss'
import './collection-preview.styles.scss'
import {connect} from 'react-redux'
import {addItem}   from "../../redux/cart/cart.action";


const PreviewItems = ({item, addItem }) => {
    const { name, price, imageUrl} = item;
    return(
        <div className="collection-item">
            <div className="image"
                 style={{backgroundImage: `url(${imageUrl})`,}}/>
            <div className= "collection-footer">
                <span className='name'>{name}</span>
                <span className='price'>{price}</span>
            </div>
            <button onClick={() => addItem(item)} className='submit-btn'>Add to cart</button>

        </div>
    )
}

const mapDispatchToProps = dispatch => ({
    addItem: item => dispatch(addItem(item)),
});

export default connect(null, mapDispatchToProps)(PreviewItems);