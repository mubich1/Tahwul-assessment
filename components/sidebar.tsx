"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartSimple,
  faFileContract,
  faFileLines,
  faHome,
  faUserGroup,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import { faFileZipper } from "@fortawesome/free-regular-svg-icons";

const navItems = [
  { label: "Dashboard", icon: faHome, href: "/" },
  { label: "Perspectives", icon: faFileContract, href: "/perspective" },
  { label: "Tasks", icon: faFileZipper, href: "/" },
  { label: "Documents", icon: faFileLines, href: "/" },
  { label: "Reports", icon: faChartSimple, href: "/" },
  { label: "Users & Roles", icon: faUserGroup, href: "/users" },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-[#1D3557] text-slate-100 flex flex-col">
      <div className="h-22 flex items-center px-6 font-bold text-lg">
        <Image src={"/logo.png"} alt={""} width={120} height={70} />
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ label, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-slate-800"
          >
            <FontAwesomeIcon icon={Icon} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};
