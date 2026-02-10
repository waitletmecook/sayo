import Link from "next/link";

export default function Header() {
  return (
    <header className="
      sticky top-0 z-50
      backdrop-blur-md
      bg-white/70
      border-b
      shadow-sm
    ">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-semibold tracking-wide">
          SAYŌ Coffee
        </h1>

        <nav className="flex gap-6 text-sm">
          <Link href="/">Главная</Link>
          <Link href="/menu">Меню</Link>
          <Link href="/about">О нас</Link>
          <Link href="/contacts">Где нас найти</Link>
        </nav>
      </div>
    </header>
  );
}
