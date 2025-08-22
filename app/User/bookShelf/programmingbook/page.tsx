import Image from "next/image";
export default function ProgrammingPage() {
  return (
    <div>
      <br />
      <h1 className="text-4xl font-bold text-center">Programming Books</h1>
      <br />
      <div className="flex justify-center gap-6">
        <Image
          src="/images/python.jpg"
          alt="Python Book"
          width={200}
          height={200}
          className="w-80 h-100"
        />
        <Image
          src="/images/java.jpg"
          alt="Java Book"
          width={150}
          height={150}
          className="w-80 h-100"
        />
        <Image
          src="/images/c.jpg"
          alt="C Book"
          width={150}
          height={150}
          className="w-80 h-100"
        />
      </div>
      <br />
      <hr />
      <p className="text-2xl text-center mt-4 font-bold">
        Programming Book (หนังสือสอนCode) เป็นหนังสือที่ช่วยสอนเรื่องการเขียนCode และเข้าใจCodeมากขึ้น จะมีหลายภาษาเช่น JAVA Python C++ ฯลฯ
      </p>
      <br />
    </div>
  );
}