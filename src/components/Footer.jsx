export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-sm py-6">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <h3 className="font-semibold mb-2">Shop and Learn</h3>
          <ul className="space-y-1">
            <li>Store</li>
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Apple Store</h3>
          <ul className="space-y-1">
            <li>Find a Store</li>
            <li>Genius Bar</li>
            <li>Today at Apple</li>
            <li>Apple Camp</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">For Business</h3>
          <ul className="space-y-1">
            <li>Apple and Business</li>
            <li>Shop for Business</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">About Apple</h3>
          <ul className="space-y-1">
            <li>Newsroom</li>
            <li>Leadership</li>
            <li>Investors</li>
            <li>Events</li>
          </ul>
        </div>
      </div>
      <div className="mt-6 text-center border-t border-gray-300 pt-4">
        <p>© {new Date().getFullYear()} Apple Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
