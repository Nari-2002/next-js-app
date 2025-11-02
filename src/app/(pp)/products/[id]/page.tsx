// app/products/[id]/page.tsx
export default async function Product({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
