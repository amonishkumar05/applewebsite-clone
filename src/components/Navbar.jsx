export default function Navbar() {
  const links = [
    "Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", "TV & Home", "Entertainment", "Accessories", "Support"
  ];

  return (
    <nav className="bg-black text-white py-2 px-6 flex justify-between items-center text-sm">
      <div className="flex gap-6 items-center">
        <img src="/assets/logo-apple.png" alt="Apple Logo" className="w-5" />
        {links.map((link, i) => (
          <a href="#" key={i} className="hover:text-gray-300">{link}</a>
        ))}
      </div>
      <div className="flex gap-4">
        <img src="/assets/logo-search.png" alt="Search" className="w-4" />
        <img src="/assets/logo-bag.png" alt="Bag" className="w-4" />
      </div>
    </nav>
  );
}
