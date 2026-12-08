import { cn } from "@/lib/cn";

/** Крупный заголовок с переносами только по \n — без разрыва слова посередине. */
export function DisplayTitle({
  as: Tag = "h1",
  title,
  className,
  id,
}: {
  as?: "h1" | "h2" | "h3";
  title: string;
  className?: string;
  id?: string;
}) {
  const lines = title.split("\n");

  return (
    <Tag id={id} className={cn(className)}>
      {lines.map((line, index) => (
        <span key={`${index}-${line}`} className="block whitespace-nowrap">
          {line}
        </span>
      ))}
    </Tag>
  );
}
