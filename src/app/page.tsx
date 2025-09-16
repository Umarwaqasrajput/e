export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 text-center px-6">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
        Welcome to My Stylish Website
      </h1>
      <p className="text-gray-700 max-w-2xl mb-8">
        Ye ek modern Next.js 15 project hai jo Tailwind CSS se design kiya gaya hai.
        Is mein Home, About aur Contact pages hain. Stylish design ke sath responsive bhi hai.
      </p>

      {/* Image */}
      <img
        src="/e.jpg"
        alt="Hero Image"
        className="w-60 rounded-2xl shadow-2xl border mb-8 transform hover:scale-105 transition"
      />

      {/* Buttons */}
      <div className="space-x-4">
        <a
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition"
        >
          About
        </a>
        <a
          href="/contact"
          className="px-6 py-3 bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition"
        >
          Contact
        </a>
      </div>
    </section>
  );
}
