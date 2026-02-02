const ItemDetail = ({ name, description, price }) => {
  return (
    <div className="item-detail">
      <h2>{name}</h2>
      <p>{description}</p>
      <h4>${price}</h4>
      <button>Agregar al carrito</button>
    </div>
  )
}

export default ItemDetail
