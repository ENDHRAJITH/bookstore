// app/page.tsx

const books = [
  {
    title: "Accountancy Question Bank",
    price: "₹180",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Economics Guide",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Business Studies Notes",
    price: "₹160",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Commerce Master Guide",
    price: "₹250",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="bg-[#fffdf8] text-[#111] overflow-hidden">
      {/* NAVBAR */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col lg:flex-row gap-5 lg:items-center justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight">CommerceHub</h1>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#">Home</a>
            <a href="#">Books</a>
            <a href="#">Notes</a>
            <a href="#">Guidance</a>
            <a href="#">Contact</a>
          </nav>

          <button className="bg-black text-white px-6 py-3 rounded-full font-medium">
            Login
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-5 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p   className="uppercase tracking-[5px] text-sm text-orange-500 mb-5">
              CBSE + State Board Commerce
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-8">
              Study smarter,
              <br />
              score higher.
            </h1>

            <p className="text-gray-600 text-lg leading-9 mb-10 max-w-2xl">
              Premium commerce books, notes, question banks and mentorship
              sessions designed by experienced educator Naresh Kumar.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                Explore Collection
              </button>

              <button className="border border-black px-8 py-4 rounded-full font-semibold hover:bg-black hover:text-white transition">
                Book Session
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-10 left-10 w-full h-full bg-orange-200 rounded-[40px]" />

            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop"
              alt="Books"
              className="relative z-10 rounded-[40px] h-[500px] md:h-[650px] w-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-5 lg:px-10 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            ["18+", "Years Teaching"],
            ["14", "Books Published"],
            ["9,200+", "Students Guided"],
            ["98%", "Pass Rate"],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-[30px] p-8 text-center shadow-sm"
            >
              <h3 className="text-4xl font-black text-orange-500 mb-3">
                {item[0]}
              </h3>

              <p className="text-gray-600">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="py-24 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-8 justify-between lg:items-end mb-16">
            <div>
              <p className="uppercase tracking-[5px] text-sm text-orange-500 mb-4">
                Featured Collection
              </p>

              <h2 className="text-5xl font-black leading-tight">
                Books crafted for board exam success.
              </h2>
            </div>

            <input
              type="text"
              placeholder="Search books..."
              className="border border-gray-300 px-6 py-4 rounded-full outline-none w-full lg:w-[350px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {books.map((book, index) => (
              <div
                key={index}
                className="bg-white rounded-[35px] overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="h-[350px] w-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-7">
                  <p className="text-orange-500 font-medium mb-3">
                    Naresh Kumar
                  </p>

                  <h3 className="text-2xl font-bold leading-tight mb-4">
                    {book.title}
                  </h3>

                  <p className="text-gray-600 leading-8 mb-6">
                    Detailed explanations and exam-oriented preparation
                    materials.
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black">{book.price}</span>

                    <button className="bg-black text-white px-5 py-3 rounded-full hover:bg-orange-500 transition">
                      Add Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTHOR SECTION */}
      <section className="max-w-7xl mx-auto px-5 lg:px-10 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
              alt="Author"
              className="rounded-[40px] h-[650px] w-full object-cover shadow-xl"
            />
          </div>

          <div>
            <p className="uppercase tracking-[5px] text-sm text-orange-500 mb-5">
              About The Author
            </p>

            <h2 className="text-5xl font-black mb-8">Naresh Kumar</h2>

            <p className="text-gray-600 text-lg leading-9 mb-10">
              Known for simplifying difficult commerce concepts into memorable
              frameworks, Naresh Kumar has helped thousands of students achieve
              outstanding board exam results.
            </p>

            <div className="space-y-6">
              {[
                "CBSE + State Board Expert",
                "Exam-Focused Teaching Method",
                "Trusted by Thousands of Students",
                "Clear & Practical Explanations",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-[#f8f5ef] p-5 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center text-xl font-bold">
                    ✓
                  </div>

                  <p className="font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MENTORSHIP */}
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="uppercase tracking-[5px] text-sm text-orange-400 mb-5">
                Personal Guidance
              </p>

              <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
                Learn directly from the author.
              </h2>

              <p className="text-gray-400 text-lg leading-9 mb-10">
                One-to-one focused mentorship for Commerce students preparing
                for board exams.
              </p>

              <button className="bg-orange-500 px-8 py-5 rounded-full font-semibold hover:scale-105 transition">
                Book Session
              </button>
            </div>

            <div className="grid gap-6">
              <div className="border border-white/10 rounded-[30px] p-8">
                <h3 className="text-3xl font-bold mb-4">One-to-One Sessions</h3>

                <p className="text-gray-400 leading-8">
                  Personalized sessions focused entirely on your syllabus and
                  exam preparation.
                </p>
              </div>

              <div className="border border-white/10 rounded-[30px] p-8">
                <h3 className="text-3xl font-bold mb-4">Strategy & Notes</h3>

                <p className="text-gray-400 leading-8">
                  Get handwritten notes, answer-writing methods and smart exam
                  strategies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111] text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 text-center">
          <h2 className="text-4xl font-black text-white mb-5">CommerceHub</h2>

          <p className="max-w-2xl mx-auto leading-8 mb-8">
            Premium educational resources and mentorship for Commerce students
            across CBSE and State Boards.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm mb-8">
            <a href="#">Home</a>
            <a href="#">Books</a>
            <a href="#">Guides</a>
            <a href="#">Mentorship</a>
            <a href="#">Contact</a>
          </div>

          <p className="text-sm">© 2026 CommerceHub. All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  );
}
