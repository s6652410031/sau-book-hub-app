import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center py-8 bg-gray-100">
      <Image
        src="/images/sau_logo.png"
        alt="SAU logo"
        width={200}
        height={200}
        className="w-100 h-100"
      />
      <br />
      <Link
        href="/Home"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        enter book hub
      </Link>
    </div>
  );
}