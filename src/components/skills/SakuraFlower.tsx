import { SAKURA_INNER } from "./sakura";

export default function SakuraFlower({
  className,
  size,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: SAKURA_INNER }}
    />
  );
}
