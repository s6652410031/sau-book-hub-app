import Image from "next/image";
export default function FinancialPage() {
  return (
    <div>
      <br />
      <h1 className="text-4xl font-bold text-center">Financial Books</h1>
      <br />
      <div className="flex justify-center gap-6">
        <Image
          src="/images/1.jpg"
          alt="Money Summary"
          width={200}
          height={200}
          className="w-80 h-100"
        />
        <Image
          src="/images/2.jpg"
          alt="การเงินการลงทุน"
          width={150}
          height={150}
          className="w-80 h-100"
        />
        <Image
          src="/images/3.jpg"
          alt="Money 101"
          width={150}
          height={150}
          className="w-80 h-100"
        />
      </div>
      <br />
      <hr />
      <p className="text-2xl text-center mt-4 font-bold">
        Financial Book (หนังสือการเงิน) เป็นหนังสือที่ช่วยให้คนอ่านเข้าใจการจัดการบริหารเงิน หรือหาเงินได้ดีขึ้น
      </p>
      <br />
    </div>
  );
}