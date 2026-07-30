import Image from "next/image";

type Props = {
  image: string;
};

export default function GalleryCard({ image }: Props) {
  return (
    <div className="group relative overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/5]">
        <Image
          src={image}
          alt="Cafe Gallery"
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/20" />
    </div>
  );
}