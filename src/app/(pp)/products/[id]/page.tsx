import { Metadata } from "next";

type props={
  params:Promise<{id:string}>
}

export const generateMetadata = async ({params}:props):Promise<Metadata> => {
  const { id } = await params; 
  return {
    title:`product ${id}`
    }
}

    

export default async function Product({params}:props) {
  const { id } = await params; 
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();
  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>💰 {product.price}$</p>
      <img src={product.image} alt={product.title} width={200} />
    </div>
  );
}
