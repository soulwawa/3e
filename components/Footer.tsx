import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <Link href="#top">맨 위로 ↑</Link>
    </footer>
  );
}
