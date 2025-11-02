"use client";

import { usePathname } from "next/navigation";

function NotFound() {
    const pathname=usePathname()
    const reviewid=pathname.split("/")[4]
    const productid=pathname.split("/")[2]
  return (
    <div>
        <h1>{reviewid} Review unavailable is unavailable for Product {productid}</h1>
    </div>
  )
}

export default NotFound