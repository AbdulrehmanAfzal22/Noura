import Heading from '../common/Heading';
import {Link} from 'react-router-dom';

export default function CartHeader({count=0}){
  return <header className="commerce-page-header cart-header">
    <p className="commerce-eyebrow">Noùra by Anila · Your edit</p>
    <Heading as="h1">Your Collection</Heading>
    <p>{count} {count===1?'considered piece':'considered pieces'} selected for you.</p>
    <Link to="/shop">Continue exploring <span aria-hidden="true">↗</span></Link>
  </header>;
}