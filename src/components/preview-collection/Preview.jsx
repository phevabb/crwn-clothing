import PreviewItems from "../preview-items/PreviewItems";

const Preview = ({title, items}) =>(
    <div className='collection-preview'>
        <h1 className='title'>({title.toUpperCase()})</h1>
        <div className="preview">

            {
                items.filter((item, idx) => idx < 4 )
                    .map((item) => (

                    <PreviewItems key={item.id} item={item} />
                ))
            }


        </div>
    </div>
)

export default Preview;