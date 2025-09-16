export default function AboutPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-teal-100 text-center px-6">
      <h1 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-green-600 to-teal-600 text-transparent bg-clip-text">
        About Me
      </h1>
      <div className="max-w-2xl bg-white shadow-lg rounded-2xl p-6 space-y-4">
        <p className="text-gray-700">
          Mera naam Umar Waqas Rajput hai. Mujhe technology aur AI mein interest hai. 
          Ye website Next.js aur Tailwind CSS ke sath banayi gayi hai.
        </p>
        <ul className="text-gray-800 text-left list-disc list-inside">
          <li>📚 Education:</li>
          <li>💻 Skills: YouTube, Facebook Page, WhatsApp Group</li>
          <li>🌙 Hobby: Masjid jana, Quran aur Namaz</li>
        </ul>
      </div>
    </section>
  );
}
