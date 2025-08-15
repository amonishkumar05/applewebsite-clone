/* src/components/Hero.jsx */
export default function Hero({ title, description, image, links, darkText }) {
  return (
    <section
      className="flex flex-col items-center justify-center text-center h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "contain", // keeps image proportional
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <h1
        className={`text-5xl font-bold ${
          darkText ? "text-black" : "text-white"
        }`}
      >
        {title}
      </h1>
      <p
        className={`mt-4 text-xl ${
          darkText ? "text-black" : "text-white"
        }`}
      >
        {description}
      </p>
      <div className="flex gap-6 mt-6">
        {links.map((link, index) => (
          <a
            key={index}
            href="#"
            className={`text-lg underline hover:opacity-80 ${
              darkText ? "text-blue-600" : "text-blue-400"
            }`}
          >
            {link}
          </a>
        ))}
      </div>
    </section>
  );
}
