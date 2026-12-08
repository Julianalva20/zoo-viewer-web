import Image from "next/image";
import Link from "next/link";
import { Animal } from "../data/animals";

type AnimalCardProps = {
  animal: Animal;
};

export default function AnimalCard({ animal }: AnimalCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">

      {/* Animal image */}
      <div className="relative h-64">
        <Image
          src={animal.image}
          alt={animal.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      {/* Animal information */}
      <div className="p-6">

        <span className="bg-[#D5DCC4] text-[#35412B] px-3 py-1 rounded-full text-sm font-medium">
          {animal.category}
        </span>

        <h2 className="text-2xl font-bold mt-4 mb-2">
          {animal.name}
        </h2>

        <p className="text-gray-600 mb-4">
          {animal.description}
        </p>

        <div className="text-sm text-gray-600 space-y-2 mb-6">
          <p>
            <strong>Habitat:</strong> {animal.habitat}
          </p>

          <p>
            <strong>Diet:</strong> {animal.diet}
          </p>
        </div>

        <Link
          href={`/animals/${animal.id}`}
          className="block text-center bg-[#65734B] text-white py-3 rounded-lg hover:bg-[#53603D] transition"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}
