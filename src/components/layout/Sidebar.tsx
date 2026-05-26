"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Factory,
  PenTool,
  Monitor,
  FolderTree,
  ShoppingCart,
  GitMerge,
  Users,
  CheckSquare,
  Star,
  ShieldAlert,
  Settings,
  ChevronDown,
  ChevronUp,
  Wrench
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  title: string;
  href?: string;
  icon?: React.ReactNode;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  {
    title: "Overview",
    href: "/overview",
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    title: "Factory Overview",
    href: "/factory-overview",
    icon: <Factory className="h-4 w-4" />,
  },
  {
    title: "Mold Dashboard",
    href: "/mold-dashboard",
    icon: <PenTool className="h-4 w-4" />,
  },
  {
    title: "Machine",
    href: "/machine",
    icon: <Monitor className="h-4 w-4" />,
  },
  {
    title: "Categories",
    icon: <FolderTree className="h-4 w-4" />,
    children: [
      {
        title: "Machine Management",
        children: [
          { title: "Machine List", href: "/machine/management/list" },
          { title: "Machine Staffing", href: "/machine/management/staffing" },
        ],
      },
      // {
      //   title: "Space Configuration",
      //   children: [
      //     { title: "Space Level List", href: "/space/level" },
      //     { title: "Space List", href: "/space/list" },
      //   ],
      // },
      // {
      //   title: "Staff & Others",
      //   children: [
      //     { title: "Staff List", href: "/staff/list" },
      //     { title: "Step Management", href: "/staff/step-management" },
      //     { title: "Industry Filters", href: "/staff/industry-filters" },
      //     { title: "Drawing Code List", href: "/staff/drawing-code" },
      //   ],
      // },
    ],
  },
  {
    title: "Order & Mold",
    icon: <ShoppingCart className="h-4 w-4" />,
    children: [
      { title: "Mold List", href: "/planning/mold" },
      { title: "PO Management", href: "/planning/po-management" },
    ]
  },
  {
    title: "Process",
    icon: <GitMerge className="h-4 w-4" />,
    children: [
      { title: "Parts", href: "/process/parts" },
      { title: "Contents", href: "/process/contents" },
      { title: "Template Builder", href: "/settings/template-builder" },
      { title: "Production Scheduling", href: "/planning/production-scheduling" },

    ]
  },
  // {
  //   title: "Staff",
  //   href: "/staff",
  //   icon: <Users className="h-4 w-4" />,
  // },
  // {
  //   title: "Tasks",
  //   icon: <CheckSquare className="h-4 w-4" />,
  //   children: [
  //     { title: "Operator Kanban", href: "/operator/kanban" },
  //     { title: "Error Logging", href: "/operator/error-logging" }
  //   ]
  // },
  {
    title: "Maintenance",
    icon: <Wrench className="h-4 w-4" />,
    children: [
      { title: "Execution Log", href: "/maintenance/execution-log" }
    ]
  },
  // {
  //   title: "My Reviews",
  //   href: "/reviews",
  //   icon: <Star className="h-4 w-4" />,
  // },
  {
    title: "RBAC Management",
    icon: <ShieldAlert className="h-4 w-4" />,
    children: [
      { title: "Master Data", href: "/settings/master-data" },
    ]
  },
  {
    title: "Settings",
    href: "/settings",
    icon: <Settings className="h-4 w-4" />,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  // We auto-expand based on the image: Categories, Machine Management, Space Configuration are open
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "Categories": true,
    "Machine Management": true,
    "Space Configuration": true,
    "Staff & Others": true,
  });

  const toggleItem = (title: string) => {
    setOpenItems((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const renderNavItems = (items: NavItem[], depth = 0) => {
    return items.map((item, index) => {
      const isOpen = openItems[item.title];
      const hasChildren = item.children && item.children.length > 0;
      const isActive = item.href && pathname === item.href;

      const paddingLeft = depth === 0 ? "1rem" : depth === 1 ? "2.5rem" : "3.5rem";

      if (hasChildren) {
        return (
          <div key={index} className="w-full">
            <button
              onClick={() => toggleItem(item.title)}
              className={cn(
                "flex w-full items-center justify-between py-2.5 pr-4 text-sm font-medium transition-colors rounded-full",
                isOpen ? "text-[#1e3a8a]" : "text-gray-700 hover:bg-gray-100 hover:text-[#1e3a8a]"
              )}
              style={{ paddingLeft }}
            >
              <div className="flex items-center gap-3">
                {item.icon && <div className="text-gray-500">{item.icon}</div>}
                <span>{item.title}</span>
              </div>
              {isOpen ? (
                <ChevronUp className="h-4 w-4 text-[#1e3a8a]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-500" />
              )}
            </button>
            {isOpen && (
              <div className="mt-1 flex flex-col gap-1">
                {renderNavItems(item.children!, depth + 1)}
              </div>
            )}
          </div>
        );
      }

      return (
        <div key={index} className="w-full px-2">
          <Link
            href={item.href || "#"}
            className={cn(
              "flex w-full items-center gap-3 py-2.5 pr-4 text-sm font-medium transition-colors rounded-full",
              isActive
                ? "bg-[#1e3a8a] text-white shadow-sm"
                : "text-gray-700 hover:bg-gray-100 hover:text-[#1e3a8a]"
            )}
            style={{ paddingLeft: `calc(${paddingLeft} - 0.5rem)` }}
          >
            {item.icon && (
              <div className={isActive ? "text-white" : "text-gray-500"}>
                {item.icon}
              </div>
            )}
            <span>{item.title}</span>
          </Link>
        </div>
      );
    });
  };

  return (
    <aside className="hidden w-64 flex-col border-r bg-white md:flex h-screen sticky top-0 overflow-hidden shadow-sm z-40">
      <div className="flex flex-col items-center justify-center p-6 border-b border-gray-100">
        <div className="flex items-center">
          <svg width="45" height="45" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="50%" stopColor="#4bc4eb" />
                <stop offset="50%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
            {/* Left Chevron */}
            <path
              d="M 45 15 L 25 15 L 5 50 L 25 85 L 45 85 L 25 50 Z"
              fill="#4bc4eb"
              stroke="#4bc4eb"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Diamond Ring */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M 55 15 L 95 15 L 115 50 L 95 85 L 55 85 L 35 50 Z M 75 15 L 55 50 L 75 85 L 95 50 Z"
              fill="url(#ringGradient)"
              stroke="url(#ringGradient)"
              strokeWidth="6"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[2.75rem] text-[#1e3a8a] tracking-wide ml-2 leading-none" style={{ fontFamily: 'Georgia, ui-serif, serif' }}>IIC</span>
        </div>
        <div className="text-[10px] font-bold text-[#1e3a8a] mt-1 tracking-tight">Industry Innovation Center 4.0</div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1 custom-scrollbar">
        {renderNavItems(navItems)}
      </div>

      {/* <div className="p-4 mt-auto">
        <div className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 transition-colors cursor-pointer text-white rounded-full text-sm font-bold w-fit shadow-md">
          <div className="flex items-center justify-center w-6 h-6 bg-white/20 rounded-full border border-white/40">
            N
          </div>
          <span>5 Issues</span>
          <div className="flex items-center justify-center ml-1">
            <span className="text-xs font-normal">✕</span>
          </div>
        </div>
      </div> */}
    </aside>
  );
}
