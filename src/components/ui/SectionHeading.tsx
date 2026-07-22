type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  serif?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  serif = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 max-w-3xl lg:mb-16 ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow ? (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`${
          serif ? "font-serif" : "font-display"
        } text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
