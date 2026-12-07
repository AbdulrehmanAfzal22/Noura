import Heading from './Heading';
import Button from './Button';

export default function ErrorState({error,retry}){
  return <div className="state error" role="alert"><Heading as="h2">Something needs attention</Heading><p>{error?.message||error}</p>{retry&&<Button type="button" onClick={retry}>Try again</Button>}</div>;
}