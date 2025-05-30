import { useState } from "react";

const FilterableMarketList = () => {
  const [searchText, setSearchText] = useState("");
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [sortOrder, setSortOrder] = useState(null); // null, 'asc', 'desc'

  // Sample products array with 50 items
  const products = [
    { id: 1, name: "iPhone 14 Pro", price: 999, isAvailable: true },
    { id: 2, name: "Samsung Galaxy S23", price: 899, isAvailable: false },
    { id: 3, name: "MacBook Air M2", price: 1199, isAvailable: true },
    { id: 4, name: "Dell XPS 13", price: 1099, isAvailable: true },
    { id: 5, name: "iPad Pro 12.9", price: 1099, isAvailable: false },
    { id: 6, name: "AirPods Pro", price: 249, isAvailable: true },
    { id: 7, name: "Sony WH-1000XM4", price: 299, isAvailable: true },
    { id: 8, name: "Nintendo Switch", price: 299, isAvailable: false },
    { id: 9, name: "PlayStation 5", price: 499, isAvailable: false },
    { id: 10, name: "Xbox Series X", price: 499, isAvailable: true },
    { id: 11, name: "Apple Watch Series 8", price: 399, isAvailable: true },
    { id: 12, name: "Google Pixel 7", price: 599, isAvailable: false },
    { id: 13, name: "Surface Pro 9", price: 999, isAvailable: true },
    { id: 14, name: "Canon EOS R5", price: 3899, isAvailable: false },
    { id: 15, name: "Sony A7 IV", price: 2499, isAvailable: true },
    { id: 16, name: "Tesla Model 3", price: 46990, isAvailable: false },
    { id: 17, name: "BMW i4", price: 55400, isAvailable: true },
    { id: 18, name: "Rolex Submariner", price: 8100, isAvailable: false },
    { id: 19, name: "Omega Speedmaster", price: 5350, isAvailable: true },
    { id: 20, name: 'LG OLED C2 65"', price: 1799, isAvailable: true },
    { id: 21, name: 'Samsung QN90A 75"', price: 2299, isAvailable: false },
    { id: 22, name: "Dyson V15 Detect", price: 749, isAvailable: true },
    { id: 23, name: "KitchenAid Stand Mixer", price: 379, isAvailable: true },
    { id: 24, name: "Vitamix A3500", price: 599, isAvailable: false },
    { id: 25, name: "Peloton Bike+", price: 2495, isAvailable: true },
    { id: 26, name: "Mirror Home Gym", price: 1495, isAvailable: false },
    { id: 27, name: "Herman Miller Aeron", price: 1395, isAvailable: true },
    { id: 28, name: "Steelcase Leap V2", price: 996, isAvailable: true },
    { id: 29, name: "Secretlab Titan Evo", price: 519, isAvailable: false },
    { id: 30, name: "Bose QuietComfort 45", price: 329, isAvailable: true },
    { id: 31, name: "Marshall Acton III", price: 279, isAvailable: true },
    { id: 32, name: "Sonos One SL", price: 179, isAvailable: false },
    { id: 33, name: "Ring Video Doorbell", price: 99, isAvailable: true },
    {
      id: 34,
      name: "Nest Learning Thermostat",
      price: 249,
      isAvailable: false,
    },
    { id: 35, name: "Philips Hue Starter Kit", price: 199, isAvailable: true },
    { id: 36, name: "Instant Pot Duo 7-in-1", price: 89, isAvailable: true },
    {
      id: 37,
      name: "Ninja Foodi Pressure Cooker",
      price: 149,
      isAvailable: false,
    },
    { id: 38, name: "Breville Barista Express", price: 699, isAvailable: true },
    { id: 39, name: "Nespresso Vertuo Next", price: 159, isAvailable: true },
    { id: 40, name: "Keurig K-Elite", price: 169, isAvailable: false },
    { id: 41, name: "Lululemon Align Leggings", price: 128, isAvailable: true },
    { id: 42, name: "Patagonia Better Sweater", price: 99, isAvailable: false },
    { id: 43, name: "Nike Air Jordan 1", price: 170, isAvailable: true },
    { id: 44, name: "Adidas Ultraboost 22", price: 180, isAvailable: true },
    { id: 45, name: "Allbirds Tree Runners", price: 98, isAvailable: false },
    { id: 46, name: "Yeti Rambler 20oz", price: 29, isAvailable: true },
    { id: 47, name: "Hydro Flask 32oz", price: 44, isAvailable: true },
    {
      id: 48,
      name: "Stanley Adventure Quencher",
      price: 45,
      isAvailable: false,
    },
    { id: 49, name: "RTIC 30oz Tumbler", price: 29, isAvailable: true },
    { id: 50, name: "Contigo AUTOSEAL Gizmo", price: 19, isAvailable: false },
  ];

  // Filter and sort products based on search text, availability, and price
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesAvailability = showOnlyAvailable
        ? product.isAvailable
        : true;
      return matchesSearch && matchesAvailability;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.price - b.price;
      } else if (sortOrder === "desc") {
        return b.price - a.price;
      }
      return 0; // Default order (no sorting)
    });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Filterable Market List
      </h1>

      {/* Search and Filter Controls */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 w-full">
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="availability-filter"
              checked={showOnlyAvailable}
              onChange={(e) => setShowOnlyAvailable(e.target.checked)}
              className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label
              htmlFor="availability-filter"
              className="text-gray-700 font-medium"
            >
              Show only available items
            </label>
          </div>
        </div>
      </div>

      {/* Price Sorting Buttons */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-gray-700 font-medium">Sort by price:</span>
          <div className="flex rounded-lg border border-gray-300 overflow-hidden">
            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? null : "asc")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                sortOrder === "asc"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Low to High
            </button>
            <button
              onClick={() => setSortOrder(sortOrder === "desc" ? null : "desc")}
              className={`px-4 py-2 text-sm font-medium border-l border-gray-300 transition-colors ${
                sortOrder === "desc"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              High to Low
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-gray-600">
          Showing {filteredProducts.length} of {products.length} products
          {sortOrder && (
            <span className="text-blue-600 ml-1">
              (sorted {sortOrder === "asc" ? "low to high" : "high to low"})
            </span>
          )}
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${
              product.isAvailable ? "border-green-500" : "border-red-500"
            }`}
          >
            <h3 className="font-semibold text-gray-800 mb-2 text-sm">
              {product.name}
            </h3>
            <p className="text-lg font-bold text-blue-600 mb-2">
              ${product.price.toLocaleString()}
            </p>
            <div className="flex items-center">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  product.isAvailable
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {product.isAvailable ? "✓ Available" : "✗ Out of Stock"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No products found matching your criteria.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Try adjusting your search terms or filters.
          </p>
        </div>
      )}
    </div>
  );
};

export default FilterableMarketList;
