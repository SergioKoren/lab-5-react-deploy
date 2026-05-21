import { useEffect, useState } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  // відкриття через 60 сек
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  // якщо закрито — нічого не показуємо
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">

        <h2 className="text-xl font-bold mb-4">Зворотній зв’язок</h2>

        <form
          action="https://formspree.io/f/mjgjvrpg"
          method="POST"
          className="flex flex-col gap-3"
        >
          <input
            type="text"
            name="name"
            placeholder="Ім’я"
            required
            className="border p-2 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="border p-2 rounded"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            className="border p-2 rounded"
          />

          <textarea
            name="message"
            placeholder="Ваше повідомлення"
            className="border p-2 rounded"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Відправити
          </button>
        </form>

        <button
          onClick={() => setIsOpen(false)}
          className="mt-4 text-red-500"
        >
          Закрити
        </button>

      </div>
    </div>
  );
}

export default ContactForm;