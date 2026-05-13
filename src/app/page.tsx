# Bookstore Website Clone (Next.js + Tailwind CSS)

## 1. Create Next.js Project

```bash
npx create-next-app@latest bookstore-ui
cd bookstore-ui
```

Choose:

* TypeScript → Yes
* ESLint → Yes
* Tailwind CSS → Yes
* App Router → Yes

---

## 2. Replace `app/page.tsx`

```tsx
export default function Home() {
  const categories = [
    {
      title: 'Love & Romance',
      icon: '❤',
      color: 'bg-[#0d3b66]',
    },
    {
      title: 'Cooking & Food',
      icon: '🍴',
      color: 'bg-[#ff4fa3]',
    },
    {
      title: 'Computer',
      icon: '💻',
      color: 'bg-[#12d6d6]',
    },
    {
      title: 'Crime Books',
      icon: '✏',
      color: 'bg-[#ff4fa3]',
    },
    {
      title: 'Business',
      icon: '🧾',
      color: 'bg-[#0d3b66]',
    },
  ]

  const books = [
    '/book1.jpg',
    '/book2.jpg',
    '/book3.jpg',
    '/book4.jpg',
    '/book5.jpg',
  ]

  return (
    <main className="min-h-screen bg-[#e9e9e9] py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl overflow-hidden">
        {/* Navbar */}
        <header className="flex items-center justify-between px-8 py-5 border-b bg-white">
          <div>
            <h1 className="text-2xl font-bold text-[#12d6d6]">
              BookStore
            </h1>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-[#12d6d6]">
              HOME
            </a>
            <a href="#" className="hover:text-[#12d6d6]">
              ABOUT
            </a>
            <a href="#" className="hover:text-[#12d6d6]">
              SERVICES
            </a>
            <a href="#" className="hover:text-[#12d6d6]">
              BLOG
            </a>
            <a href="#" className="hover:text-[#12d6d6]">
              CONTACT
            </a>
          </nav>

          <div className="flex gap-3 text-[#12d6d6] text-lg">
            <span>●</span>
            <span>●</span>
            <span>●</span>
          </div>
        </header>

        {/* Hero Section */}
        <section
          className="relative h-[420px] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1400&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-white/70" />

          <div className="relative z-10 text-center px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-5">
              WELCOME TO OUR BOOKSTORE
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Simply Dummy Text of the Printing Type Setting Industry
            </p>

            <div className="flex justify-center gap-4">
              <button className="bg-[#12d6d6] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition">
                Read More
              </button>

              <button className="border border-[#12d6d6] text-[#12d6d6] px-6 py-3 rounded-full font-semibold hover:bg-[#12d6d6] hover:text-white transition">
                Purchase Now
              </button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="grid grid-cols-2 md:grid-cols-5">
          {categories.map((item, index) => (
            <div
              key={index}
              className={`${item.color} text-white flex flex-col items-center justify-center py-10 gap-3`}
            >
              <div className="text-4xl">{item.icon}</div>
              <h3 className="font-semibold text-center">{item.title}</h3>
            </div>
          ))}
        </section>

        {/* News Section */}
        <section className="grid md:grid-cols-2 gap-10 px-8 py-14 bg-white">
          <div>
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop"
              alt="Books"
              className="rounded-lg shadow-lg h-[280px] w-full object-cover"
            />

            <div className="bg-[#0d3b66] text-white p-5 mt-4 rounded-lg">
              <h3 className="text-xl font-bold">New Book Store</h3>
              <p className="text-sm mt-2 text-gray-200">
                Best collection of books available for all readers.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Latest News
            </h2>

            <div className="space-y-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex gap-4 items-start">
                  <div className="bg-[#ff4fa3] text-white w-14 h-14 rounded-lg flex items-center justify-center text-xl font-bold">
                    {item}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">
                      Dummy Heading Text Here
                    </h3>
                    <p className="text-gray-500 text-sm mt-1 leading-6">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Repudiandae, saepe.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Book Collection */}
        <section className="bg-[#12d6d6] py-14 px-8">
          <h2 className="text-center text-3xl font-bold text-white mb-10">
            Book Collection
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {books.map((book, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={`https://picsum.photos/300/400?random=${index + 1}`}
                  alt="Book"
                  className="h-[260px] w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}