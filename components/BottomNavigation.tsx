import Link from "next/link";

const BottomNavigation = () => {
  const navItems = [
    { label: "Explorar", icon: "🔍", href: "/" },
    { label: "Catálogo", icon: "🏠", href: "/catalog" },
    { label: "Favoritos", icon: "♡", href: "#" },
    { label: "Iniciar sesión", icon: "👤", href: "#" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-200 bg-white md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 text-xs ${
              item.href === "#" ? "text-gray-400" : "text-gray-800"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
