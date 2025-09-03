
"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import classnames from "classnames";
import { AiFillBug } from "react-icons/ai";

const NavBar = () => {
  const currentPath = usePathname();
  const links = [
    { label: "Dashboard", href: "/" },
    { label: "Issues", href: "/issues" }, // هنا اتغير
  ];

  return (
    <nav className="flex space-x-6 border-b mb-5 px-5 h-14 items-center">

      <Link href="/" aria-label="Home">
        <AiFillBug className="text-2xl" />
      </Link>
      <ul className="flex space-x-6">
        {links.map((link) => (
          <li key={link.href}>
            <Link
            key={link.href}
              className={classnames({
                "nav-link": true,
                "!text-zinc-900": link.href === currentPath,
              })}
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
