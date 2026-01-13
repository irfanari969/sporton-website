import Image from "next/image";
import Link from "next/link";

const categoryList = [
  { name: "Running", imgUrl: "category-running.png", active: true },
  { name: "Tennis", imgUrl: "category-tennis.png", active: false },
  { name: "Basketball", imgUrl: "category-basketball.png", active: false },
  { name: "Football", imgUrl: "category-football.png", active: false },
  { name: "Badminton", imgUrl: "category-badminton.png", active: false },
  { name: "Swimming", imgUrl: "category-swimming.png", active: false },
];

const CategoriesSection = () => {
  return (
    <section id="category-section" className="max-w-7xl mx-auto px-6 pb-20 pt-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-bold text-xl text-zinc-900">Browse By Categories</h2>
        <Link href="#" className="flex gap-1 text-[#FF5D39] font-bold text-xs items-center hover:underline group">
          <span>See All Categories</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {categoryList.map((category, index) => (
          <div
            key={index}
            className={`rounded-md py-10 flex flex-col items-center justify-center transition-all cursor-pointer border-2
              ${category.active
                ? "border-[#FF5D39] bg-[#F8F8F8]"
                : "border-transparent bg-[#F3F0EF] hover:border-zinc-200"}`}
          >

            <div className="relative w-16 h-16 mb-4">
              <Image
                src={`/images/categories/${category.imgUrl}`}
                fill
                alt={category.name}
                className="object-contain"
              />
            </div>

            <div className={`font-bold text-sm ${category.active ? "text-[#FF5D39]" : "text-[#FF5D39]"}`}>
              {category.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;