import NavBarBookShelf from "@/components/NavbarbookShelf";

export default function bookShelfPage({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <br />
      <h1 className="text-6xl font-bold text-center">Bookshelf</h1>
      <p className="text-lg text-center mt-4">
        please select catagory from the navigation bar to view your bookshelf.
      </p>
      <br />
      <NavBarBookShelf />
      {children}
    </div>
  );
}