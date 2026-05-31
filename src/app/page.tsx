const books = [
  {
    title: "Accountancy Question Bank",
    price: "₹180",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Economics Guide",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Business Studies Notes",
    price: "₹160",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="bg-[#070b1a] text-white overflow-hidden min-h-screen">
      {/* BACKGROUND GLOW */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-purple-600/30 blur-[150px] rounded-full" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col lg:flex-row gap-5 lg:items-center justify-between">
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              CommerceX
            </h1>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm text-gray-300 font-medium justify-center">
            <a href="#" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Guides
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Notes
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Mentorship
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </nav>

          <button className="bg-gradient-to-r from-cyan-500 to-purple-600 px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
            Login
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-5 md:px-10 lg:px-20 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-block px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 mb-8">
              Trusted by 9,200+ Students
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-8">
              Learn Commerce with
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                {" "}
                clarity.
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-9 max-w-2xl mb-10">
              Premium CBSE and State Board guides, notes, and mentorship
              sessions crafted by educator Naresh Kumar.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-gradient-to-r from-cyan-500 to-purple-600 px-9 py-5 rounded-2xl font-semibold text-lg hover:scale-105 transition">
                Explore Books
              </button>

              <button className="border border-white/10 bg-white/5 backdrop-blur-md px-9 py-5 rounded-2xl font-semibold text-lg hover:bg-white/10 transition">
                View Courses
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-16">
              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 text-center">
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">18+</h3>
                <p className="text-gray-400 text-sm">Years</p>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 text-center">
                <h3 className="text-3xl font-bold text-purple-400 mb-2">14</h3>
                <p className="text-gray-400 text-sm">Books</p>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 text-center">
                <h3 className="text-3xl font-bold text-cyan-400 mb-2">9.2K+</h3>
                <p className="text-gray-400 text-sm">Students</p>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 text-center">
                <h3 className="text-3xl font-bold text-purple-400 mb-2">98%</h3>
                <p className="text-gray-400 text-sm">Pass Rate</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full" />

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="Students"
              className="relative z-10 rounded-[40px] border border-white/10 shadow-2xl w-full max-w-[580px] h-[700px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* BOOK SECTION */}
      <section className="px-5 md:px-10 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 lg:items-end justify-between mb-16">
            <div>
              <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-4">
                Premium Collection
              </p>

              <h2 className="text-5xl font-black leading-tight">
                Study materials designed to score higher.
              </h2>
            </div>

            <input
              type="text"
              placeholder="Search guides or notes..."
              className="bg-white/5 border border-white/10 backdrop-blur-xl px-7 py-5 rounded-2xl outline-none w-full lg:w-[400px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
            {Array.from({ length: 6 }).map((_, index) => {
              const book = books[index % books.length];

              return (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] overflow-hidden hover:-translate-y-3 transition duration-300"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="h-[380px] w-full object-cover hover:scale-110 transition duration-500"
                    />

                    <div className="absolute top-5 right-5 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-sm">
                      CBSE
                    </div>
                  </div>

                  <div className="p-8">
                    <p className="text-cyan-400 mb-3">Naresh Kumar</p>

                    <h3 className="text-3xl font-bold leading-tight mb-5">
                      {book.title}
                    </h3>

                    <p className="text-gray-400 leading-8 mb-7">
                      Detailed concepts, solved examples, and exam-focused
                      preparation materials.
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-black">{book.price}</span>

                      <button className="bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
                        Add Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MENTORSHIP */}
      <section className="px-5 md:px-10 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-[45px] p-8 md:p-16 backdrop-blur-2xl">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="uppercase tracking-[5px] text-sm text-cyan-400 mb-5">
                Personal Mentorship
              </p>

              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
                One-to-One Sessions with Naresh Kumar.
              </h2>

              <p className="text-gray-400 text-lg leading-9 mb-10">
                Private sessions for Business Studies, Economics, and
                Accountancy with focused exam preparation.
              </p>

              <button className="bg-gradient-to-r from-cyan-500 to-purple-600 px-10 py-5 rounded-2xl font-semibold text-lg hover:scale-105 transition">
                Book Session
              </button>
            </div>

            <div className="grid gap-6">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4">✔ Doubt Solving</h3>
                <p className="text-gray-400 leading-8">
                  Get difficult concepts explained clearly.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4">✔ Exam Strategy</h3>
                <p className="text-gray-400 leading-8">
                  Learn answer-writing and board exam techniques.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4">✔ Premium Notes</h3>
                <p className="text-gray-400 leading-8">
                  Access exclusive handwritten study materials.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 md:px-10 lg:px-20 py-14 text-center text-gray-500">
        © 2026 CommerceX Learning Platform. All Rights Reserved.
      </footer>
    </main>
  );
}
