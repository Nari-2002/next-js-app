import { notFound } from "next/navigation";

export default async function Review({
  params,
}: {
  params: Promise<{ id: string; reviewid: string }>;
}) {
  const { id, reviewid } = await params;
  if(parseInt(reviewid)>100){
    notFound()
  }

  return (
    <div>
      <h1>Product ID: {id}</h1>
      <h1>Review ID: {reviewid}</h1>
    </div>
  );
}
