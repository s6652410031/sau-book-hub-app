import NavBarUser from "@/components/NavbarUser";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavBarUser />
      {children}
    </div>
  );
}