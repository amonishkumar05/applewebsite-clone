export default function Section({ title, description, image, darkText }) {
  return (
    <section
      className="flex flex-col items-center justify-center text-center h-[80vh] bg-cover bg-center"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <h2
        className={`text-4xl font-bold ${
          darkText ? "text-black" : "text-white"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-2 text-lg ${
          darkText ? "text-black" : "text-white"
        }`}
      >
        {description}
      </p>
    </section>
  );
}
