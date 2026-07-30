type Props = {
  subtitle: string;
  title: string;
};

export default function SectionTitle({
  subtitle,
  title,
}: Props) {
  return (
    <div className="mb-12">
      <p className="text-sm uppercase tracking-[0.3em] text-amber-700">
        {subtitle}
      </p>

      <h2 className="mt-3 text-4xl font-bold lg:text-5xl">
        {title}
      </h2>
    </div>
  );
}