import { useState } from 'react'
import Footer from '../components/Footer'
import loadedFries from '../assets/menu/savoury/loaded-fries.png'
import burgerFries from '../assets/menu/savoury/burger-fries.png'
import friesMeal from '../assets/menu/savoury/fries-meal.png'
import pizzaThursday from '../assets/pizza-thursday.png'

export type ProductDetailsItem = {
  name: string
  description: string
  rating: string
  time: string
  price?: string
  image?: string
}

const Heart = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.4a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
const Chevron = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
const Delivery = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h12v12H3zM15 9h3l3 3v5h-6zM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M7 9h4M7 12h3" /></svg>
const Shield = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 3.5 5v6c0 5.3 3.6 9.7 8.5 11 4.9-1.3 8.5-5.7 8.5-11V5L12 2Zm-1.4 13.7L7.4 12.5l1.5-1.5 1.7 1.7 4.6-4.6 1.5 1.5-6.1 6.1Z" /></svg>
const Cutlery = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3v8M3.5 3v5a2.5 2.5 0 0 0 5 0V3M6 11v10M16 3v18M16 3c3 1 4.5 3.5 4.5 6H16" /></svg>
const Review = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 2.8 5.6 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 8.5l6.2-.9L12 2Z" /></svg>

const recommendations = [
  { name: 'Lemon Iced Tea', price: '₦1,500', image: friesMeal },
  { name: 'Slush', price: '₦2,000', image: burgerFries },
  { name: 'Shawarma', price: '₦6,000', image: pizzaThursday },
]

export default function ProductDetailsPage({ product, onCart }: { product: ProductDetailsItem; onCart: () => void }) {
  const [favorite, setFavorite] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const image = product.image || loadedFries
  const price = product.price || '₦0'
  return <main className="site-shell product-details-page">
    <section className="detail-hero"><img src={image} alt={product.name} /><button className={favorite ? 'saved' : ''} onClick={() => setFavorite(value => !value)} aria-label={`Save ${product.name}`}><Heart /></button></section>
    <section className="detail-content">
      <h1>{product.name}</h1>
      <p className="detail-description">{product.description}</p>
      <div className="detail-rating"><span>★　{product.rating}</span><i /> <b>20 reviews</b></div>
      <strong className="detail-price">{price}</strong>
      <div className="detail-buy-row"><div><span>Quantity</span><div className="detail-stepper"><button onClick={() => setQuantity(value => Math.max(1, value - 1))}>−</button><b>{quantity}</b><button onClick={() => setQuantity(value => value + 1)}>+</button></div></div><button className="detail-add" onClick={onCart}>Add to Cart</button></div>
      <div className="detail-benefits"><div><Delivery /><span>Estimated Delivery<b>25 - 30 minutes</b></span></div><i /><div><Shield /><span>Secure Payments<b>100% secured</b></span></div></div>
      <div className="detail-accordions"><button><Cutlery />Product Details<Chevron /></button><button><Review />Customer Reviews (20)<Chevron /></button><button><Delivery />Delivery Information<Chevron /></button></div>
      <div className="detail-related-heading"><h2>You might also like</h2><button>See All</button></div>
      <div className="detail-related">{recommendations.map(item => <article key={item.name}><img src={item.image} alt="" /><h3>{item.name}</h3><b>{item.price}</b></article>)}</div>
    </section>
    <Footer />
  </main>
}
