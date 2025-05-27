
import { useState } from "react";

export default function Product({ name, price, description, onAddToCart }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <>
      <div
        className={`h-[200px] rounded-lg shadow-lg bg-gray-200 p-6 max-w-md mx-auto my-4 transition-transform duration-500 perspective-1000`}
        style={{ perspective: 1000 }}
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 ${flipped ? 'rotate-y-180' : ''}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front Side */}
          <div className={`w-full h-full ${flipped ? 'invisible' : 'visible'} absolute top-0 left-0`} style={{ backfaceVisibility: 'hidden' }}>
            <div className="text-2xl font-bold mb-4 capitalize text-center">{name}</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-lg font-semibold text-blue-700">${price}</div>
              <div className="text-gray-600">{description}</div>
            </div>
            <div className="flex justify-center mt-6">
              <button
                className="rounded-l-full bg-blue-600 text-white px-6 py-2 font-semibold focus:outline-none hover:bg-blue-700 transition-colors duration-200"
                onClick={() => setFlipped(true)}
              >
                View Description
              </button>
              <button
                className="rounded-r-full bg-green-600 text-white px-6 py-2 font-semibold focus:outline-none hover:bg-green-700 transition-colors duration-200 -ml-px"
                onClick={onAddToCart}
              >
                Add To Cart
              </button>
            </div>
          </div>
          {/* Back Side */}
          <div
            className={`w-full h-full flex flex-col items-center justify-center absolute top-0 left-0 ${flipped ? 'visible' : 'invisible'}`}
            style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
          >
            <div className="text-xl font-semibold mb-6">This is the Product Description</div>
            <button
              className="rounded-full bg-gray-400 text-white px-6 py-2 font-semibold focus:outline-none hover:bg-gray-500 transition-colors duration-200"
              onClick={() => setFlipped(false)}
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
