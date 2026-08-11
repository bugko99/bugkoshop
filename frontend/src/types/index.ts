export type HarvesterType = 'bagger' | 'hopper'; // 'bagger' = รถกระสอบ, 'hopper' = รถอุ้ม

export type HarvesterStatus = 'available' | 'booked' | 'maintenance'; // 'available' = ว่าง, 'booked' = ไม่ว่าง, 'maintenance' = ซ่อมแซม

export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export interface Harvester {
  id: string;
  code: string;               // e.g. "RH-01"
  name: string;               // e.g. "Kubota DC-70G Plus"
  type: HarvesterType;        // 'bagger' | 'hopper'
  status: HarvesterStatus;    // 'available' | 'booked' | 'maintenance'
  pricePerRai: number;        // บาท / ไร่
  dailyCapacityRai: number;   // ความสามารถเกี่ยวไร่/วัน
  horsePower: number;         // แรงม้า (HP)
  tankCapacity: string;       // ขนาดกระสอบ / ความจุถังอุ้ม
  location: string;           // พิกัดประจำการ
  operatorName: string;       // ชื่อคนขับ/พนักงานประจำรถ
  operatorPhone: string;      // เบอร์ติดต่อคนขับ
  imageUrl: string;           // รูปภาพรถเกี่ยว
  description: string;
  features: string[];
}

export interface Booking {
  id: string;
  bookingCode: string;          // e.g. "BK-2026-001"
  harvesterId: string;          // รหัสรถเกี่ยว
  farmerName: string;           // ชื่อเกษตรกรผู้จอง
  farmerPhone: string;          // เบอร์โทรศัพท์
  locationSubdistrict: string;  // ตำบล
  locationDistrict: string;     // อำเภอ
  locationProvince: string;     // จังหวัด
  areaRai: number;              // จำนวนไร่
  riceVariety: string;          // สายพันธุ์ข้าว (หอมมะลิ, กข 43 ฯลฯ)
  fieldCondition: 'dry' | 'wet_mud' | 'fallen_rice'; // สภาพแปลงนา (นาแห้ง / นาหล่ม / ข้าวล้ม)
  startDate: string;            // วันเริ่มเกี่ยว YYYY-MM-DD
  endDate: string;              // วันเสร็จสิ้น YYYY-MM-DD
  totalPrice: number;           // ราคารวมคำนวณ (บาท)
  depositAmount: number;        // มัดจำ 20%
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface FleetStatsSummary {
  totalHarvesters: number;
  availableCount: number;
  bookedCount: number;
  maintenanceCount: number;
  totalBookings: number;
  totalHarvestedRai: number;
  totalRevenue: number;
}
