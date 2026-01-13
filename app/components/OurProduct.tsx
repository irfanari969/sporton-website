import Image from "next/image";
import Link from "next/link";

const productList = [
  { name: "SportsOn Hyperfast Shoes", category: "Running", price: 329000, imgUrl: "product-3.png" },
  { name: "SportsOn Rockets Tennis", category: "Tennis", price: 999000, imgUrl: "product-2.png" },
  { name: "SportsOn Slowlivin", category: "Running", price: 119000, imgUrl: "product-1.png" },
  { name: "SportsOn HyperSoccer v2", category: "Football", price: 458000, imgUrl: "product-4.png" },
  { name: "SportsOn HyperSoccer v2", category: "Football", price: 458000, imgUrl: "product-4.png" },
  { name: "SportsOn Slowlivin", category: "Running", price: 119000, imgUrl: "product-5.png" },
  { name: "SportsOn Hyperfast Shoes", category: "Running", price: 329000, imgUrl: "product-3.png" },
  { name: "SportsOn Rockets Tennis", category: "Tennis", price: 999000, imgUrl: "product-7.png" },
];

const ProductsSection = () => {
  return (
    <section id="products-section" className="max-w-7xl mx-auto px-6 mt-20 mb-20">
      <h2 className="text-center text-4xl font-[1000] italic uppercase mb-16 tracking-tighter text-zinc-900">
        OUR <span className="text-[#FF5D39]">PRODUCTS</span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
        {productList.map((product, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="bg-[#F3F0EF] rounded-sm p-8 relative flex items-center justify-center aspect-[4/5] mb-5">
              <button className="absolute top-4 right-4 bg-[#FF5D39] text-white w-9 h-9 flex items-center justify-center rounded-md font-bold hover:bg-black transition-colors z-10 shadow-sm">
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </button>

              <Image
                src={`/images/products/${product.imgUrl}`}
                alt={product.name}
                width={300}
                height={300}
                className="w-full object-contain group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-[16px] text-zinc-900 leading-tight">
                {product.name}
              </h3>
              <div className="flex justify-between items-center">
                <span className="text-zinc-400 text-sm font-medium">
                  {product.category}
                </span>
                <span className="text-[#FF5D39] font-bold text-sm">
                  {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                  }).format(product.price)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;