import Image from "next/image";
import Link from "next/link";
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="ClayHeartHub — home" className={`inline-flex items-center gap-3 ${className}`}>
      <Image src="/brand/clayheart-crest-white.png" alt="" width={56} height={37} className="h-9 w-auto" priority />
      <span className="font-display text-lg font-bold tracking-tight">ClayHeart<span className="text-clay">Hub</span></span>
    </Link>);
}
