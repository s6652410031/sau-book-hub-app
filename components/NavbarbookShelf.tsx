import Link from "next/link";
export default function NavBarMain() {
  return (
    <nav>
      <div className="flex justify-center gap-6 py-5 bg-amber-800 text-white text-bold text-xl">
        <Link href="/User/bookShelf/yourshelf">Your Shelf</Link>
        <Link href="/User/bookShelf/magazines">Magazines</Link>
        <Link href="/User/bookShelf/manga">Manga</Link>
        <Link href="/User/bookShelf/novel">Novel</Link>
        <Link href="/User/bookShelf/financialbook">Financial Book</Link>
        <Link href="/User/bookShelf/programmingbook">Programming Book</Link>
      </div>
    </nav>
  );
}