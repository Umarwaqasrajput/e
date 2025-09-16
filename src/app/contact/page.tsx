export default function ContactPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 to-red-100 text-center px-6">
      <h1 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-pink-600 to-red-600 text-transparent bg-clip-text">
        Contact Me
      </h1>
      <form className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition"
        >
          Send Message
        </button>
      </form>

      <a
        href="/"
        className="mt-6 px-6 py-3 bg-gray-800 text-white rounded-full shadow hover:bg-gray-900 transition"
      >
        Back to Home
      </a>
    </section>
  );
}
