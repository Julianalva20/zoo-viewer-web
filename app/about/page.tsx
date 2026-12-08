/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This page introduces the ZooViewer application.
 * It explains the purpose and goals of the website.
 * It displays the main features available to visitors.
 * Users can navigate directly to the animal directory.
 * Responsive Tailwind CSS styling supports different screen sizes.
 */

import Link from "next/link";
import Image from "next/image";

const features = [
  {
    number: "01",
    title: "Discover Wildlife",
    description:
      "Explore different animal species and learn about their unique characteristics.",
  },
  {
    number: "02",
    title: "Search and Filter",
    description:
      "Find animals by name or browse through different animal categories.",
  },
  {
    number: "03",
    title: "Learn About Animals",
    description:
      "Discover information about animal habitats, diets, and natural environments.",
  },
];

export default function AboutPage() {
  return (
    <div>

      {/* Page heading */}
      <section className="bg-[#D5DCC4] text-center px-6 py-20">

        <p className="uppercase tracking-[4px] text-sm mb-4">
          Our Story
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mb-5">
          About ZooViewer
        </h1>

        <p className="text-lg max-w-2xl mx-auto text-[#65734B]">
          Bringing people closer to the incredible world
          of wildlife.
        </p>

      </section>

      {/* Mission section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="relative h-[400px] rounded-2xl overflow-hidden">

            <Image
              src="/images/Tiger.jpg"
              alt="Tiger in its natural environment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

          <div>

            <p className="uppercase tracking-[3px] text-[#65734B] text-sm mb-4">
              Our Mission
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Making Wildlife Accessible
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg mb-5">
              ZooViewer was created to provide an interactive
              and accessible way for people to learn about
              animals from around the world.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              Our platform allows visitors to explore different
              species, discover their habitats, and develop
              a greater appreciation for wildlife and nature.
            </p>

            <Link
              href="/animals"
              className="inline-block bg-[#65734B] text-white px-8 py-3 rounded-lg hover:bg-[#53603D] transition"
            >
              Explore Animals
            </Link>

          </div>

        </div>

      </section>

      {/* Application features */}
      <section className="bg-[#D5DCC4] px-6 py-20">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            What ZooViewer Offers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {features.map((feature) => (
              <div
                key={feature.number}
                className="bg-[#F8F7F0] rounded-xl p-8 shadow-sm"
              >

                <span className="text-4xl font-bold text-[#87966A]">
                  {feature.number}
                </span>

                <h3 className="text-2xl font-bold mt-5 mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Development team */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">

        <h2 className="text-4xl font-bold mb-4">
          Meet Our Team
        </h2>

        <p className="text-gray-600 mb-12">
          Developed by Software Development students at SAIT.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            {
              name: "Yassine Ouzzi",
              role: "Database and Authentication",
            },
            {
              name: "Julian Knight-Alvarez",
              role: "Frontend Development and UI",
            },
            {
              name: "Carl Andrew Ibarlin",
              role: "Backend API Development",
            },
          ].map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-xl p-8 shadow-md"
            >

              <div className="w-20 h-20 rounded-full bg-[#A3AD85] mx-auto mb-5 flex items-center justify-center text-2xl font-bold">

                {member.name.charAt(0)}

              </div>

              <h3 className="text-xl font-bold mb-2">
                {member.name}
              </h3>

              <p className="text-[#65734B]">
                {member.role}
              </p>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}