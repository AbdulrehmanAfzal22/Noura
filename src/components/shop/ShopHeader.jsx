import Heading from '../common/Heading';
export default function ShopHeader(){
  return <header className="shop-header">
    <p className="shop-eyebrow">Collection</p>
    <Heading as="h1">Explore Noùra by Anila</Heading>
    <p className="shop-header__description">Browse florals, earth tones and occasion looks.</p>
  </header>;
}