import Image from "next/image";
export default function MangaPage() {
  return (
    <div>
      <br />
      <h1 className="text-4xl font-bold text-center">Manga</h1>
      <br />
      <div className="flex justify-center gap-6">
                    <Image
                      src="/images/gachiakuta.jpg"
                      alt="เขตหนองแขมปะทะเขตสามย่าน"
                      width={150}
                      height={150}
                      className="w-80 h-100"
                    />
                    <Image
                      src="/images/DMS.jpg"
                      alt="ดาบพิฆาต อีสาน"
                      width={150}
                      height={150}
                      className="w-80 h-100"
                    />
                    <Image
                      src="/images/JJK.jpg"
                      alt="มหาเวทผนึกตุ้ด"
                      width={150}
                      height={150}
                      className="w-80 h-100"
                    />
      </div>
      <br />
      <hr />
      <p className="text-2xl text-center mt-4 font-bold">
        Manga(มังงะ) เป็นหนังการ์ตูนที่ได้รับความนิยมในประเทศญี่ปุ่น และเริ่มได้รับความนิยมมากขึ้นในหลายๆประเทศ
      </p>
      <br />
    </div>
  );
}