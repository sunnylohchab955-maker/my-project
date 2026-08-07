import Link from "next/link";
import styles from "./button.module.css";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${styles.btn} ${styles[variant]}`}
    >
      <span>{children}</span>
    </Link>
  );
}