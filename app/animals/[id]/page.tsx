/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This page displays detailed information about an individual animal.
 * It receives an animal ID through the dynamic URL.
 * The ID is used to find the corresponding animal record.
 * The page displays the animal's image, habitat, diet and description.
 * Invalid animal IDs return a not-found page.
 */

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { animals } from "../../../data/animals";

type AnimalDetailsProps = {
  params: Promise<{ id: string }>;
};

export default async function AnimalDetails({
  params,
}: AnimalDetailsProps) {
  const { id } = await params;

  // Find the selected animal
  const animal = animals.find(
    (item) => String(item.id) === id
  );

  // Handle invalid animal IDs
  if (!animal) {
    notFound();
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Back button */}
      <Link
        href="/animals"
        className="inline-block mb-8 font-semibold text-[#65734B] hover:underline"
      >
        ← Back to Animals
      </Link>

      {/* Animal details container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-2xl overflow-hidden shadow-lg">

        {/* Animal image */}
        <div className="relative min-h-[350px] lg:min-h-[550px]">
          <Image
            src={animal.image}
            alt={animal.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Animal information */}
        <div className="p-8 lg:p-12">

          <span className="inline-block bg-[#D5DCC4] text-[#35412B] px-4 py-2 rounded-full text-sm font-semibold">
            {animal.category}
          </span>

          <h1 className="text-5xl font-bold mt-5 mb-6">
            {animal.name}
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {animal.description}
          </p>

          <h2 className="text-2xl font-bold mb-5">
            Animal Information
          </h2>

          {/* Habitat information */}
          <div className="bg-[#F8F7F0] rounded-xl p-5 mb-4">
            <h3 className="font-semibold text-[#65734B] mb-2">
              Habitat
            </h3>

            <p className="text-lg">
              {animal.habitat}
            </p>
          </div>

          {/* Diet information */}
          <div className="bg-[#F8F7F0] rounded-xl p-5 mb-4">
            <h3 className="font-semibold text-[#65734B] mb-2">
              Diet
            </h3>

            <p className="text-lg">
              {animal.diet}
            </p>
          </div>

          {/* Category information */}
          <div className="bg-[#F8F7F0] rounded-xl p-5">
            <h3 className="font-semibold text-[#65734B] mb-2">
              Category
            </h3>

            <p className="text-lg">
              {animal.category}
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}