import Link from "next/link";

export default function Registerage() {
  return (
    <div>
      <h1 className="text-6xl font-bold text-center">Register</h1>
      <br />
      <hr />
      <p className="text-lg text-center mt-4">Register account</p>
      <br />
      <br />
      <br />
      <div className="flex justify-center">
        <Link
          href="/Home/login"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          register
        </Link>
      </div>
      <br />
      <p className="text-lg text-center mt-4">
        {" "}
        have an account already?{" "}
        <a href="/Home/login" className="text-blue-500 hover:underline">
          login
        </a>
      </p>
    </div>
  );
}