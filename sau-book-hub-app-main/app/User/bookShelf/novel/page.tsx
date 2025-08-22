import Image from "next/image";
export default function NovelPage() {
  return (
    <div>
      <br />
      <h1 className="text-4xl font-bold text-center">Light Novel</h1>
      <br />
      <div className="flex justify-center gap-6">
              <Image
                src="/images/ap.jpg"
                alt="American Psycho"
                width={150}
                height={150}
                className="w-80 h-100"
              />
              <Image
                src="/images/86.jpg"
                alt="Eighty Six"
                width={150}
                height={150}
                className="w-80 h-100"
              />
              <Image
                src="/images/TDC.jpg"
                alt="The Divine Comedy"
                width={150}
                height={150}
                className="w-80 h-100"
              />
            </div>
            <br />
      <hr />
      <p className="text-2xl text-center mt-4 font-bold">
        Novel(โนเวล) เป็นหนังสือที่เน้นการอ่านตัวอักษรมากกว่าภาพ เป็นที่นิยมจำนวนมากไปจนถีงการทำหนังจาก Novel
      </p>
      <br />
    </div>
  );
}