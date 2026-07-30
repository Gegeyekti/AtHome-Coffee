import clsx from "clsx";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "rounded-full px-7 py-3 font-medium transition-all duration-300",
        {
          "bg-[#4B2E2B] text-white hover:bg-[#3a221f]":
            variant === "primary",

          "border border-white text-white hover:bg-white hover:text-black":
            variant === "outline",
        }
      )}
    >
      {children}
    </button>
  );
}