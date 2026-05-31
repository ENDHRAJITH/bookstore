// app/page.tsx

const books = [
  {
    title: "Accountancy Question Bank",
    price: "₹180",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Economics Notes",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Business Studies Guide",
    price: "₹160",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="bg-[#0f172a] text-white overflow-hidden">
      {/* BACKGROUND EFFECTS */}    
      <div className="fixed top-[-150px] left-[-150px] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl" />
      <div className="fixed bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl" />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0f172a]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col lg:flex-row gap-5 lg:items-center justify-between">
          <h1 className="text-3xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
            CommerceVerse
          </h1>

          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-pink-400 transition">
              Home
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Guides
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Notes
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Mentorship
            </a>
            <a href="#" className="hover:text-pink-400 transition">
              Contact
            </a>
          </nav>

          <button className="bg-gradient-to-r from-pink-500 to-cyan-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full mb-8">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-sm text-gray-300">
                  Trusted by 9,200+ Commerce Students
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-8">
                The future of
                <span className="block bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Commerce Learning
                </span>
              </h1>

              <p className="text-gray-400 text-lg md:text-xl leading-9 max-w-2xl mb-10">
                Premium guides, handwritten notes, and exam-focused question
                banks designed by Naresh Kumar for CBSE and State Board
                students.
              </p>

              <div className="flex flex-wrap gap-5">
                <button className="bg-gradient-to-r from-pink-500 to-cyan-500 px-8 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition">
                  Explore Collection
                </button>

                <button className="border border-white/10 bg-white/5 px-8 py-5 rounded-2xl text-lg font-semibold hover:bg-white/10 transition">
                  Watch Demo
                </button>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-16">
                {[
                  ["18+", "Years"],
                  ["14", "Books"],
                  ["9.2K+", "Students"],
                  ["98%", "Pass Rate"],
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 text-center"
                  >
                    <h3 className="text-3xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                      {item[0]}
                    </h3>

                    <p className="text-gray-400 text-sm">{item[1]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative">
              {/* FLOATING CARDS */}
              <div className="absolute top-0 right-0 bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-5 w-[220px] z-20">
                <p className="text-sm text-gray-400 mb-2">Live Mentorship</p>

                <h3 className="text-2xl font-bold mb-3">1-on-1 Sessions</h3>

                <button className="bg-white text-black px-4 py-2 rounded-xl font-semibold text-sm">
                  Book Now
                </button>
              </div>

              <div className="absolute bottom-0 left-0 bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-5 w-[240px] z-20">
                <p className="text-sm text-gray-400 mb-2">Bestseller</p>

                <h3 className="text-2xl font-bold">Accountancy Master Guide</h3>
              </div>

              {/* MAIN IMAGE */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-[50px] blur-3xl" />

                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                  alt="Students"
                  className="relative z-10 rounded-[50px] h-[700px] w-full object-cover border border-white/10 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOK GRID */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[5px] text-sm text-pink-400 mb-5">
              Premium Collection
            </p>

            <h2 className="text-5xl md:text-6xl font-black leading-tight max-w-4xl mx-auto">
              Commerce resources designed to maximize board exam scores.
            </h2>
          </div>

          {/* UNIQUE ZIGZAG LAYOUT */}
          <div className="space-y-16">
            {books.map((book, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-[40px] blur-2xl" />

                  <img
                    src={book.image}
                    alt={book.title}
                    className="relative z-10 rounded-[40px] h-[500px] w-full object-cover border border-white/10"
                  />
                </div>

                {/* CONTENT */}
                <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10">
                  <p className="text-pink-400 font-medium mb-4">Naresh Kumar</p>

                  <h3 className="text-5xl font-black leading-tight mb-6">
                    {book.title}
                  </h3>

                  <p className="text-gray-400 text-lg leading-9 mb-8">
                    Detailed concepts, important questions, solved answers,
                    revision materials and exam-oriented preparation.
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-5">
                    <span className="text-4xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                      {book.price}
                    </span>

                    <button className="bg-gradient-to-r from-pink-500 to-cyan-500 px-7 py-4 rounded-2xl font-bold hover:scale-105 transition">
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENTORSHIP */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="bg-gradient-to-r from-pink-500 to-cyan-500 rounded-[50px] p-[1px]">
            <div className="bg-[#111827] rounded-[50px] p-10 md:p-16">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <p className="uppercase tracking-[5px] text-sm text-pink-400 mb-5">
                    Personalized Mentorship
                  </p>

                  <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
                    Learn directly from Naresh Kumar.
                  </h2>

                  <p className="text-gray-400 text-lg leading-9 mb-10">
                    Focused mentorship sessions designed to improve concepts,
                    confidence, and board exam performance.
                  </p>

                  <button className="bg-gradient-to-r from-pink-500 to-cyan-500 px-8 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition">
                    Book Session
                  </button>
                </div>

                {/* FEATURE CARDS */}
                <div className="grid gap-6">
                  {[
                    "Private Doubt Solving",
                    "Board Exam Strategy",
                    "Handwritten Premium Notes",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="bg-white/5 border border-white/10 rounded-3xl p-7 flex items-center gap-5"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center text-2xl font-black">
                        ✓
                      </div>

                      <h3 className="text-2xl font-bold">{item}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col lg:flex-row gap-10 items-center justify-between">
          <div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-3">
              CommerceVerse
            </h2>

            <p className="text-gray-500">Modern Commerce Learning Platform</p>
          </div>

          <div className="flex flex-wrap gap-6 text-gray-400">
            <a href="#">Home</a>
            <a href="#">Guides</a>
            <a href="#">Notes</a>
            <a href="#">Mentorship</a>
            <a href="#">Contact</a>
          </div>

          <button className="bg-white/5 border border-white/10 px-7 py-4 rounded-2xl">
            Subscribe Newsletter
          </button>
        </div>
      </footer>
    </main>
  );
}
