import NavBarHome from "@/components/NavbarHome";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavBarHome />
      {children}
    </div>
  );
}