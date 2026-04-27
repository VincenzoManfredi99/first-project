const ImageComponent = (props) => {
    return (
        <img 
            src={props.url} 
            alt="Descrizione" 
            style={{ display: 'block', width: '200px', height: '200px', border: '5px solid red' }}
        />
    )
}

export default ImageComponent