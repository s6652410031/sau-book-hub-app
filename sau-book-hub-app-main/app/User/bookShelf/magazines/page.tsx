import Image from "next/image";
export default function MagazinesPage() {
  return (
    <div>
      <br />
      <h1 className="text-4xl font-bold text-center">Magazines</h1>
      <br />
        <div className="flex justify-center gap-6">
                          <Image
                            src="/images/VG.jpg"
                            alt="Vogue"
                            width={150}
                            height={150}
                            className="w-80 h-100"
                          />
                          <Image
                            src="/images/TIME.jpg"
                            alt="TIME Magazine"
                            width={150}
                            height={150}
                            className="w-80 h-100"
                          />
                          <Image
                            src="/images/BB.jpg"
                            alt="Business"
                            width={150}
                            height={150}
                            className="w-80 h-100"
                          />
      </div>
      <br />
      <hr />
      <p className="text-2xl text-center mt-4 font-bold">
        Magazine(นิตยสาร) เป็นสื่อให้ความบันเทิง ความรู้ แฟชั่นหรือสิ่งต่างๆ 
      </p>
      <br />
    </div>
  );
}