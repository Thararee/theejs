interface ProductDetailPageProps {
  params: {
    id: string;
  };
}

const products = [
  {
    id: 1,
    name: 'โทรศัพท์มือถือ Samsung Galaxy S24',
    price: 25900,
    description: 'สมาร์ตโฟนเรือธงพร้อมชิปประมวลผลรุ่นใหม่และกล้องคุณภาพสูง',
  },
  {
    id: 2,
    name: 'โน้ตบุ๊ก MacBook Air M3',
    price: 42900,
    description: 'โน้ตบุ๊กบางเบาที่มาพร้อมชิป Apple M3 และแบตเตอรี่ใช้งานได้ตลอดวัน',
  },
  {
    id: 3,
    name: 'หูฟังไร้สาย AirPods Pro',
    price: 8990,
    description: 'หูฟังตัดเสียงรบกวน Active Noise Cancellation และ Spatial Audio',
  },
  {
    id: 4,
    name: 'แท็บเล็ต iPad Air',
    price: 21900,
    description: 'แท็บเล็ตหน้าจอ Liquid Retina ขนาด 11 นิ้ว รองรับ Apple Pencil',
  },
];

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  // ✅ Next.js 16: params เป็น object ปกติ
  const { id } = params;

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">ไม่พบสินค้าที่คุณค้นหา</h1>
        <p className="text-slate-500">กรุณาตรวจสอบรหัสสินค้าอีกครั้ง</p>
      </main>
    );
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

      <div className="bg-slate-100 p-6 rounded-lg mb-4">
        <p className="text-2xl font-bold text-blue-600">
          ฿{product.price.toLocaleString()}
        </p>
      </div>

      <p className="text-slate-600 leading-relaxed">
        {product.description}
      </p>
    </main>
  );
}
