import { ChevronRight } from "lucide-react";
import Link from "next/link";


interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const BreadCrumb = ({ items }: BreadcrumbProps) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex flex-wrap gap-2 text-sm text-gray-600">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center">
              {item.path && !isLast ? (
                <Link
                  href={item.path}
                  className="hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-900 font-medium">{item.label}</span>
              )}
              {!isLast && <span className="mx-2"><ChevronRight className="w-4 h-4 text-gray-500" /></span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadCrumb;
