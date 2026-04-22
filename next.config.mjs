/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',      // Static HTML export — ใช้กับ shared hosting / Plesk
  trailingSlash: true,   // ทำให้ path เป็น /about/ แทน /about (ป้องกัน 404 บน server)
  images: {
    unoptimized: true,   // จำเป็นสำหรับ static export (Next.js image optimizer ไม่ทำงานบน static)
  },
}

export default nextConfig
