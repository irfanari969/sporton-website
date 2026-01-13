import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="w-full bg-white border-b border-zinc-50 sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-6">

        <Link href="/">
          <Image
            src="/images/logo.svg"
            alt="sporton logo"
            width={127}
            height={30}
            priority
          />
        </Link>

        <nav className="hidden md:flex gap-16 font-bold text-[15px]">
          <Link
            href="#"
            className="text-zinc-900 relative after:content-[''] after:block after:bg-[#FF5D39] after:h-[2px] after:w-full after:absolute after:bottom-[-4px] after:left-0"
          >
            Home
          </Link>
          <Link href="#" className="text-zinc-500 hover:text-[#FF5D39] transition-colors">
            Category
          </Link>
          <Link href="#" className="text-zinc-500 hover:text-[#FF5D39] transition-colors">
            Explore Products
          </Link>
        </nav>

        <div className="flex gap-8 items-center">
          <button className="text-zinc-800 hover:text-[#FF5D39] transition-colors">
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          <div className="relative cursor-pointer text-zinc-800 hover:text-[#FF5D39] transition-colors">
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <div className="bg-[#FF5D39] rounded-full w-4 h-4 absolute -top-1.5 -right-2 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
              3
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;