// app/page.tsx

const books = [
  {
    title: "Accountancy Question Bank",
    price: "₹180",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Economics Guide",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Business Studies Notes",
    price: "₹160",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="bg-[#faf7f2] overflow-hidden text-[#111]">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/70 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-black tracking-tight">EduCommerce</h1>

          <nav className="hidden lg:flex gap-10 font-medium">
            <a href="#">Home</a>
            <a href="#">Books</a>
            <a href="#">Guides</a>
            <a href="#">Mentorship</a>
            <a href="#">Contact</a>
          </nav>

          <button className="bg-[#111] text-white px-6 py-3 rounded-full font-medium">
            Login
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-36 pb-24 px-5 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-3 bg-white shadow-lg rounded-full px-5 py-3 mb-8">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium">
                Trusted by 9,200+ Students
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-8">
              Learn Commerce
              <br />
              the modern way.
            </h1>

            <p className="text-gray-600 text-lg leading-9 max-w-2xl mb-10">
              Premium guides, notes, and question banks designed for CBSE and
              State Board students by experienced educator Naresh Kumar.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-[#ff6b35] text-white px-8 py-5 rounded-2xl font-semibold text-lg hover:scale-105 transition">
                Explore Books
              </button>

              <button className="bg-white border border-black/10 px-8 py-5 rounded-2xl font-semibold text-lg shadow-md hover:shadow-xl transition">
                Watch Demo
              </button>
            </div>

            {/* FLOATING STATS */}
            <div className="grid grid-cols-2 gap-5 mt-16">
              <div className="bg-white rounded-[30px] p-7 shadow-xl">
                <h3 className="text-4xl font-black text-[#ff6b35] mb-2">18+</h3>

                <p className="text-gray-600">Years Experience</p>
              </div>

              <div className="bg-[#111] text-white rounded-[30px] p-7 shadow-xl">
                <h3 className="text-4xl font-black mb-2">98%</h3>

                <p className="text-gray-300">Pass Rate</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            {/* ORANGE SHAPE */}
            <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#ff6b35] rounded-full blur-3xl opacity-20" />

            {/* MAIN IMAGE */}
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                alt="Students"
                className="rounded-[40px] h-[650px] w-full object-cover shadow-2xl"
              />

              {/* FLOATING CARD */}
              <div className="absolute -bottom-10 -left-5 md:left-[-40px] bg-white rounded-[30px] p-6 shadow-2xl w-[280px]">
                <p className="text-sm text-gray-500 mb-3">Featured Course</p>

                <h3 className="text-2xl font-bold mb-4">
                  Accountancy Masterclass
                </h3>

                <button className="bg-[#111] text-white w-full py-4 rounded-2xl font-semibold">
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOK SHOWCASE */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-8 justify-between lg:items-end mb-16">
            <div>
              <p className="uppercase tracking-[5px] text-sm text-[#ff6b35] mb-4">
                Bestselling Collection
              </p>

              <h2 className="text-5xl font-black leading-tight">
                Study resources built to rank higher.
              </h2>
            </div>

            <button className="bg-black text-white px-7 py-4 rounded-2xl font-semibold w-fit">
              View All
            </button>
          </div>

          {/* UNIQUE LAYOUT */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* LARGE CARD */}
            <div className="lg:row-span-2 bg-[#111] text-white rounded-[40px] overflow-hidden relative min-h-[750px]">
              <img
                src={books[0].image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />

              <div className="relative z-10 p-10 flex flex-col justify-end h-full">
                <p className="text-orange-300 mb-4">Naresh Kumar</p>

                <h3 className="text-5xl font-black leading-tight mb-6">
                  {books[0].title}
                </h3>

                <p className="text-gray-300 leading-8 mb-8">
                  Complete exam-focused preparation with solved answers,
                  important questions, and smart strategies.
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black">{books[0].price}</span>

                  <button className="bg-[#ff6b35] px-6 py-4 rounded-2xl font-semibold">
                    Add Cart
                  </button>
                </div>
              </div>
            </div>

            {/* SMALL CARDS */}
            {books.slice(1).map((book, index) => (
              <div
                key={index}
                className="bg-white rounded-[35px] overflow-hidden shadow-xl"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="h-[300px] w-full object-cover"
                />

                <div className="p-7">
                  <p className="text-[#ff6b35] font-medium mb-3">
                    Naresh Kumar
                  </p>

                  <h3 className="text-3xl font-black mb-4">{book.title}</h3>

                  <div className="flex items-center justify-between mt-6">
                    <span className="text-2xl font-black">{book.price}</span>

                    <button className="bg-[#111] text-white px-5 py-3 rounded-xl">
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* WIDE PROMO CARD */}
            <div className="lg:col-span-2 bg-[#ff6b35] text-white rounded-[40px] p-10 flex flex-col lg:flex-row gap-10 items-center">
              <div className="flex-1">
                <p className="uppercase tracking-[5px] text-sm mb-5">
                  Personal Mentorship
                </p>

                <h2 className="text-5xl font-black leading-tight mb-6">
                  One-to-One Guidance Sessions
                </h2>

                <p className="text-orange-100 text-lg leading-9 mb-8">
                  Get personalized mentoring, doubt solving, exam strategy, and
                  premium handwritten notes directly from Naresh Kumar.
                </p>

                <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold">
                  Book Session
                </button>
              </div>

              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
                alt="Mentor"
                className="w-full lg:w-[320px] h-[350px] object-cover rounded-[30px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 bg-[#111] text-white">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <p className="uppercase tracking-[5px] text-sm text-orange-300 mb-6">
            Student Feedback
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-10">
            “The clearest Commerce books I’ve ever studied from.”
          </h2>

          <p className="text-gray-400 text-xl leading-10 max-w-3xl mx-auto">
            Thousands of students across CBSE and State Boards trust Naresh
            Kumar’s materials for concept clarity and exam preparation.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-4 gap-14">
          <div>
            <h2 className="text-4xl font-black mb-5">EduCommerce</h2>

            <p className="text-gray-600 leading-8">
              Modern learning resources and mentorship for Commerce students.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-5">Quick Links</h3>

            <ul className="space-y-4 text-gray-600">
              <li>Home</li>
              <li>Books</li>
              <li>Guides</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-5">Categories</h3>

            <ul className="space-y-4 text-gray-600">
              <li>Question Banks</li>
              <li>Notes</li>
              <li>Mentorship</li>
              <li>PDF Materials</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-5">Newsletter</h3>

            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter email"
                className="border border-gray-300 px-5 py-4 rounded-2xl outline-none"
              />

              <button className="bg-[#ff6b35] text-white py-4 rounded-2xl font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
