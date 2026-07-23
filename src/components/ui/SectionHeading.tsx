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
      className={`mb-14 max-w-3xl lg:mb-[4.5rem] ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow ? (
        <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`${
          serif ? "font-serif" : "font-display"
        } text-[2rem] font-medium tracking-tight text-foreground sm:text-4xl lg:text-[3.15rem] lg:leading-[1.08]`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-6 text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed ${
            align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
