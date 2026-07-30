import Image from "next/image";

type Props = {
  name: string;
  desc: string;
  price: string;
  image: string;
};

export default function MenuCard({
  name,
  desc,
  price,
  image,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-semibold">{name}</h3>

        <p className="mt-3 text-gray-500">{desc}</p>

        <p className="mt-6 text-xl font-bold text-amber-700">
          {price}
        </p>
      </div>
    </div>
  );
}