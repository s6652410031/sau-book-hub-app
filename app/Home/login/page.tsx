import Link from "next/link";

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-6xl font-bold text-center">LogIn</h1>
      <br />
      <hr />
      <p className="text-lg text-center mt-4">Please login to continue</p>
      <p className="text-lg text-center mt-4">Hint click the button to go</p>
      <br />
      <br />
      <div className="flex justify-center">
        <Link
          href="/User"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          login
        </Link>
      </div>
      <br />
      <p className="text-lg text-center mt-4">
        {" "}
        Do not have an account?{" "}
        <a href="/Home/register" className="text-blue-500 hover:underline">
          Register here
        </a>
      </p>
    </div>
  );
}