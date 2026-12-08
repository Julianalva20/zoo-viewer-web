/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This component displays the ZooViewer homepage.
 * It introduces visitors to the application.
 * It displays different animal categories using local images.
 * Users can navigate to the animal directory through links.
 * Tailwind CSS provides responsive styling for different screen sizes.
 */

import Link from "next/link";
import Image from "next/image";

// Animal category information
const categories = [
  {
    name: "Mammals",
    image: "/images/mammal.jpg",
    description: "Discover incredible mammals from around the world.",
  },
  {
    name: "Birds",
    image: "/images/Birds.jpg",
    description: "Explore colourful birds and their unique habitats.",
  },
  {
    name: "Reptiles",
    image: "/images/Reptile.jpg",
    description: "Learn about fascinating reptiles and their environments.",
  },
];

export default function Home() {
  return (
    <div>

      {/* Hero section */}
      <section
        className="relative min-h-[550px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/Tiger.jpg')",
          backgroundPosition: "center 60%",
        }}
      >

        {/* Dark background overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Hero content */}
        <div className="relative z-10 text-center text-white px-6">

          <p className="uppercase tracking-[5px] text-sm mb-4">
            Explore. Discover. Learn.
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Discover the Wild
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Explore the animal kingdom and learn about
            incredible species from around the world.
          </p>

          <Link
            href="/animals"
            className="inline-block bg-[#A3AD85] text-[#35412B] px-8 py-4 rounded-lg font-semibold hover:bg-[#D5DCC4] transition"
          >
            Explore Animals
          </Link>

        </div>
      </section>

      {/* Animal categories section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        {/* Section heading */}
        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold mb-4 text-[#35412B]">
            Explore Animal Categories
          </h2>

          <p className="text-[#65734B]">
            Discover the diversity of the animal kingdom.
          </p>

        </div>

        {/* Responsive animal category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/animals?category=${category.name.toLowerCase()}`}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >

              {/* Category image */}
              <Image
                src={category.image}
                alt={category.name}
                width={600}
                height={400}
                className="w-full h-60 object-cover"
              />

              {/* Category information */}
              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3 text-[#35412B]">
                  {category.name}
                </h3>

                <p className="text-gray-600 mb-5">
                  {category.description}
                </p>

                <span className="font-semibold text-[#65734B]">
                  Explore Category →
                </span>

              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* About ZooViewer section */}
      <section className="bg-[#D5DCC4] px-6 py-20 text-center">

        <h2 className="text-4xl font-bold mb-6 text-[#35412B]">
          About ZooViewer
        </h2>

        <p className="max-w-3xl mx-auto text-lg leading-relaxed mb-8 text-[#35412B]">
          ZooViewer is an interactive platform designed
          to help users discover animals, explore their
          habitats, and learn more about wildlife.
          Our goal is to make learning about animals
          accessible, enjoyable, and engaging.
        </p>

        <Link
          href="/about"
          className="inline-block bg-[#65734B] text-white px-8 py-3 rounded-lg hover:bg-[#53603D] transition"
        >
          Learn More
        </Link>

      </section>

    </div>
  );
}