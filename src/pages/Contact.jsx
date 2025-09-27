export default function Contact() {
  return (
    <section className="py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="mb-4 text-gray-700">Get in touch with us for orders and inquiries.</p>
      <form className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Your Message" className="w-full border p-2 rounded" rows="4"></textarea>
        <button type="submit" className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">Send</button>
      </form>
    </section>
  );
}
