import Image from "next/image";

const AIDemoShowcase = () => {
  const demos = [
    {
      before: "/images/demo-before1.jpg",
      after: "/images/demo-after1.jpg",
      label: "Background Removal",
    },
    {
      before: "/images/demo-before2.jpg",
      after: "/images/demo-after2.jpg",
      label: "AI Color Enhancement",
    },
    {
      before: "/images/demo-before3.jpg",
      after: "/images/demo-after3.jpg",
      label: "Detail Enhancement",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black text-center">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12">
        See Pixxel’s{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AI Magic
        </span>{" "}
        in Action
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {demos.map((demo, i) => (
          <div
            key={i}
            className="relative group rounded-2xl overflow-hidden shadow-lg bg-white/5 border border-white/10"
          >
            {/* Before Image */}
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={demo.before}
                alt={`${demo.label} Before`}
                fill
                className="object-cover transform group-hover:translate-x-[-100%] transition-all duration-700 ease-in-out"
              />
              {/* After Image */}
              <Image
                src={demo.after}
                alt={`${demo.label} After`}
                fill
                className="object-cover transform translate-x-full group-hover:translate-x-0 transition-all duration-700 ease-in-out"
              />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white font-semibold">{demo.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AIDemoShowcase;
