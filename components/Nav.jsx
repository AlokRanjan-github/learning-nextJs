'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

const Nav = () => {
  const pathName = usePathname();

  return (
    <div className="h-20 bg-blue-500 flex justify-between items-center px-5 fixed top-0 left-0 right-0 ">      
      <div className="text-black font-bold text-2xl">
        🌏 Travel Guide
      </div>

      <ul className="flex gap-5 items-center">
        <li>
          <Link href="/" className={pathName === "/" ? "text-red-500" : ""}>
            Home
          </Link>
        </li>

        <li>
          <Link href="/destinations" className={pathName === "/destinations" ? "text-red-500" : ""}>
            Destination
          </Link>
        </li>

        <li>
          <Link href="/contact" className={pathName === "/contact" ? "text-red-500" : ""}>
            Contact
          </Link>
        </li>
      </ul>

    </div>
  );
};

export default Nav;