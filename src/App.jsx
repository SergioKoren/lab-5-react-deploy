import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const hour = new Date().getHours();
    setTheme(hour >= 7 && hour < 21 ? "light" : "dark");
  }, []);

  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const pageClass = isDark
    ? "bg-gray-900 text-white min-h-screen transition"
    : "bg-gradient-to-br from-gray-100 to-blue-50 text-gray-900 min-h-screen transition";

  const cardClass = isDark
    ? "bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700"
    : "bg-white p-6 rounded-2xl shadow-lg border border-gray-200";

  const itemClass = isDark
    ? "p-4 rounded-xl bg-gray-700 hover:bg-gray-600 transition"
    : "p-4 rounded-xl bg-gray-50 hover:bg-blue-50 transition";

  const mutedText = isDark ? "text-gray-300" : "text-gray-600";
  const smallText = isDark ? "text-gray-400" : "text-gray-500";
  const verySmallText = isDark ? "text-gray-400" : "text-gray-400";

  return (
    <div className={pageClass}>
      <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-6 shadow-md">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-wide">
            Корень Сергій
          </h1>

          <p className="opacity-90 text-lg">
            Спеціаліст з кібербезпеки
          </p>

          <button
            onClick={toggleTheme}
            className="mt-4 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            {isDark ? "Light theme" : "Dark theme"}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <section className={cardClass}>
            <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-2">
              Досвід роботи
            </h2>

            <div className="space-y-4">
              <div className={itemClass}>
                <h3 className="font-semibold text-lg">Спеціаліст з кібербезпеки</h3>
                <p className="text-blue-500 font-medium">NDA</p>
                <p className={`text-sm ${smallText}`}>жов 2025 – дотепер</p>
              </div>

              <div className={itemClass}>
                <h3 className="font-semibold text-lg">Викладач програмування</h3>
                <p className="text-blue-500 font-medium">Logika School</p>
                <p className={`text-sm ${smallText}`}>бер 2025 – вер 2025</p>
                <p className={`text-sm ${verySmallText}`}>Lviv · Remote</p>
              </div>

              <div className={itemClass}>
                <h3 className="font-semibold text-lg">Спеціаліст з кібербезпеки</h3>
                <p className="text-blue-500 font-medium">Vilors Studio</p>
                <p className={`text-sm ${smallText}`}>вер 2023 – жов 2024</p>
                <p className={`text-sm ${verySmallText}`}>Rivne · Hybrid</p>
              </div>
            </div>
          </section>

          <section className={cardClass}>
            <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-2">
              Ліцензії та сертифікати
            </h2>

            <div className="space-y-4">
              <div className={itemClass}>
                <h3 className="font-semibold">Cybersecurity Internship</h3>
                <p className={mutedText}>SoftServe Academy</p>
                <p className={`text-sm ${verySmallText}`}>сер 2025</p>
              </div>

              <div className={itemClass}>
                <h3 className="font-semibold">AWS Cloud Security Foundations</h3>
                <p className={mutedText}>Amazon Web Services</p>
                <p className={`text-sm ${verySmallText} mb-2`}>сер 2025</p>

                <a
                  href="https://aws.amazon.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 font-medium hover:underline"
                >
                  Переглянути сертифікат
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className={cardClass}>
            <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-2">
              Освіта
            </h2>

            <div className={itemClass}>
              <h3 className="font-semibold text-lg">
                Lviv Polytechnic National University
              </h3>
              <p className={mutedText}>Бакалавр — Кібербезпека</p>
              <p className={`text-sm ${smallText}`}>2023 – 2027</p>
              <p className={`text-sm ${verySmallText} italic`}>
                Cybersecurity, IT Risk Management
              </p>
            </div>
          </section>

          <section className={cardClass}>
            <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-2">
              Навички
            </h2>

            <div className="flex flex-wrap gap-3">
              {[
                "Cybersecurity",
                "Penetration Testing",
                "IT Risk Management",
                "Security Analysis",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm hover:bg-blue-700 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>

      <section className="max-w-6xl mx-auto p-6">
        <Reviews theme={theme} />
      </section>

      <ContactForm theme={theme} />

      <Footer />
    </div>
  );
}

export default App;