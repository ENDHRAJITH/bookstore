const books = [
  {
    title: "The Secrets",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Ancient History",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Travel Asia",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Fantasy",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="bg-[#f3f5f7] min-h-screen text-gray-800">
      {/* TOP BAR */}
      <div className="bg-black text-white text-sm py-3 px-8 flex justify-between">
        <div className="flex gap-6">
          <span>+91 90000 00000</span>
          <span>info@bookstore.com</span>
        </div>

        <div className="flex gap-4">
          <span>○</span>
          <span>○</span>
          <span>○</span>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="bg-white px-4 md:px-10 py-5 shadow-sm flex flex-col lg:flex-row gap-5 lg:gap-0 lg:items-center justify-between">
        <div className="text-3xl font-bold text-[#0d8c74]">BoOkStore</div>

        <div className="w-full lg:flex-1 lg:mx-12 flex">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full border border-gray-300 rounded-l-full px-5 py-3 outline-none"
          />

          <button className="bg-[#0d8c74] text-white px-8 rounded-r-full">
            Search
          </button>
        </div>

        <div className="flex justify-center lg:justify-end gap-4 md:gap-6 text-xs md:text-sm font-medium flex-wrap">
          <a href="#">Account</a>
          <a href="#">Wishlist</a>
          <a href="#">Cart</a>
        </div>
      </header>

      {/* MENU */}
      <div className="bg-white border-t border-gray-200 px-4 md:px-10 py-4 flex flex-col lg:flex-row gap-5 lg:gap-0 justify-between lg:items-center text-sm font-medium">
        <div className="bg-[#0d8c74] text-white px-6 py-3 rounded-full">
          Categories
        </div>

        <nav className="flex flex-wrap justify-center gap-4 md:gap-10">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
          <a href="#">About Us</a>
        </nav>

        <div className="text-[#0d8c74] font-bold">+91 84125 65</div>
      </div>

      {/* HERO */}
      <section className="bg-[#08a085] px-4 md:px-10 lg:px-16 py-14 md:py-20 relative overflow-hidden">
        <div className="grid lg:grid-cols-2 items-center gap-10">
          <div className="text-white">
            <p className="uppercase tracking-widest mb-4">Special Offer</p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              There is nothing better than to read
            </h1>

            <p className="text-lg text-white/90 mb-8">
              Find The Perfect Gift For Everyone On Your List
            </p>

            <button className="bg-white text-[#08a085] px-8 py-4 rounded-full font-semibold">
              Shop Now
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
              alt="Books"
              className="w-[220px] md:w-[320px] lg:w-[420px]"
            />
          </div>
        </div>
      </section>

      {/* BOOK SLIDER */}
      <section className="px-4 md:px-10 py-14 bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {books.map((book, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-100 rounded-full p-5 shadow-md">
                <img
                  src={book.image}
                  alt={book.title}
                  className="h-[200px] w-full object-cover rounded-lg"
                />
              </div>

              <h3 className="mt-4 font-semibold">{book.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* SALE BANNERS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 md:px-10 py-8">
        <div className="bg-[#4a237a] rounded-3xl p-10 text-white relative overflow-hidden min-h-[260px]">
          <p className="uppercase text-sm mb-3">Summer Sale</p>
          <h2 className="text-5xl font-bold mb-6">Sale 25% OFF</h2>

          <button className="bg-white text-black px-6 py-3 rounded-full font-medium">
            Shop Now
          </button>

          <img
            src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop"
            alt="Sale"
            className="absolute right-0 bottom-0 w-[250px] h-full object-cover opacity-70"
          />
        </div>

        <div className="bg-[#bfe4ea] rounded-3xl p-10 relative overflow-hidden min-h-[260px]">
          <p className="uppercase text-sm mb-3">Novel Every Day</p>
          <h2 className="text-5xl font-bold mb-6">Sale 45% OFF</h2>

          <button className="bg-white text-black px-6 py-3 rounded-full font-medium">
            Shop Now
          </button>

          <img
            src="https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=1200&auto=format&fit=crop"
            alt="Sale"
            className="absolute right-0 bottom-0 w-[250px] h-full object-cover opacity-70"
          />
        </div>
      </section>

      {/* TOP SELLING */}
      <section className="px-4 md:px-10 py-14 bg-white mt-10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">Top Selling Books</h2>
          <button className="text-[#08a085] font-semibold">View All</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300"
            >
              <img
                src={`https://picsum.photos/400/500?random=${index + 1}`}
                alt="Book"
                className="h-[320px] md:h-[280px] w-full object-cover"
              />

              <div className="p-5">
                <h3 className="font-bold text-lg mb-2">
                  Premium Book {index + 1}
                </h3>

                <p className="text-[#08a085] font-bold text-xl">$19.99</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="px-4 md:px-10 py-14">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">Latest Blog Post</h2>
          <button className="text-[#08a085] font-semibold">Read More</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={`https://picsum.photos/600/400?random=${index + 20}`}
                alt="Blog"
                className="h-[250px] w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">
                  Behind The Scenes With Author
                </h3>

                <p className="text-gray-600 leading-7">
                  Explore the amazing journey of writers and discover the
                  inspiration behind bestselling novels.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-10 px-4 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <div>
          <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
          <p className="text-gray-500">For all orders over $100</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">Money Guarantee</h3>
          <p className="text-gray-500">100% secure payment</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">Online Support</h3>
          <p className="text-gray-500">24/7 customer support</p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">Flexible Payment</h3>
          <p className="text-gray-500">Pay with multiple cards</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#03151a] text-white px-4 md:px-10 py-16 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-6">BoOkStore</h2>
            <p className="text-gray-400 leading-7">
              Discover thousands of amazing books from top authors around the
              world.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Contact Info</h3>
            <p className="text-gray-400">123 Premium Street</p>
            <p className="text-gray-400">Chennai, India</p>
            <p className="text-gray-400">+91 90000 00000</p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Explore</h3>
            <ul className="space-y-3 text-gray-400">
              <li>About Us</li>
              <li>Products</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-5">Newsletter</h3>

            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-full text-black outline-none"
              />

              <button className="bg-[#08a085] px-6 rounded-r-full">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500">
          © 2026 BookStore. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}
