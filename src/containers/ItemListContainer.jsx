import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts } from '../data/products'
import ItemList from '../components/ItemList'


const ItemListContainer = () => {
const [items, setItems] = useState([])
const { categoryId } = useParams()


useEffect(() => {
getProducts().then(data => {
const filtered = categoryId
? data.filter(p => p.category === categoryId)
: data
setItems(filtered)
})
}, [categoryId])


return <ItemList items={items} />
}


export default ItemListContainer