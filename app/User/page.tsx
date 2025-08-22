import Image from "next/image";
export default function Userpage() {
  return (
    <div className="flex flex-col justify-center items-center py-2 bg-gray-100">
      <h1 className="text-4xl font-bold text-center mt-10">
        Welcome Mr.Chaninthon
      </h1>
      <br />
      <Image
        src="/images/chanintorn01.png"
        alt="Mr.Chaninthon"
        width={200}
        height={200}
        className="w-80 h-80"
      />
      <p className="text-center mt-4">
        {" "}
        please select menu from the navigation bar
      </p>
      <br />
    </div>
  );
}
