import type { Metadata, Viewport } from "next";
import "../globals.css";
import GoogleAnalytics from "../../components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "Kori Care · koricare.kr | คู่มือช่วยเหลือการใช้ชีวิตในเกาหลี (Life Helper Portal / โคริแคร์)",
  description: "พอร์ทัลรวบรวมบริการทางการและสถานที่สำคัญสำหรับคนต่างชาติในเกาหลี — วีซ่า โอนเงิน โรงพยาบาล คำนวณเงินชดเชย",
  keywords: [
    "Kori Care", "โคริแคร์", "เงินชดเชย เกาหลี", "คนไทยในเกาหลี", 
    "วีซ่าเกาหลี", "1345", "1350", "Korea Foreigner Support"
  ],
  alternates: {
    canonical: "https://www.koricare.kr/th",
    languages: {
      "en-US": "https://www.koricare.kr",
      "x-default": "https://www.koricare.kr",
      "th-TH": "https://www.koricare.kr/th",
      "vi-VN": "https://www.koricare.kr/vi",
    },
  },
  openGraph: {
    // ปรึกษาเราได้ / ไม่มีค่าใช้จ่าย — 정중하면서 문턱이 낮은 말. ฟรี 보다 격식 있다.
    title: "Kori Care | คู่มือใช้ชีวิตในเกาหลี",
    description: "เงินชดเชย ค่าจ้างค้างจ่าย โรงพยาบาล เอกสารราชการ ไปจนถึงการหาที่พัก — เรื่องการใช้ชีวิตในเกาหลี ปรึกษาเราได้ ไม่มีค่าใช้จ่าย",
    type: "website",
    siteName: "Kori Care",
    url: "https://www.koricare.kr/th",
    locale: "th_TH",
    images: [
      {
        url: "https://www.koricare.kr/link/og/koricare_og_th.png",
        width: 1200,
        height: 630,
        alt: "Kori Care — เงินชดเชย กฎหมาย ชีวิตประจำวัน ความปลอดภัย ที่พัก",
      }
    ],
  },
  // 없으면 summary 로 떨어져 작은 정사각 카드가 된다.
  twitter: {
    card: "summary_large_image",
    title: "Kori Care | คู่มือใช้ชีวิตในเกาหลี",
    description: "เงินชดเชย ค่าจ้างค้างจ่าย โรงพยาบาล เอกสารราชการ ไปจนถึงการหาที่พัก — เรื่องการใช้ชีวิตในเกาหลี ปรึกษาเราได้ ไม่มีค่าใช้จ่าย",
    images: ["https://www.koricare.kr/link/og/koricare_og_th.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#002366",
};

// A root layout of its own, so the Thai route can declare lang="th" instead of
// inheriting a single shared <html> from the English tree.
export default function ThaiLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Kori Care",
              "alternateName": ["Koricare", "KoriCare", "코리케어", "โครีแคร์", "Kori Care Korea"],
              "url": "https://www.koricare.kr/th",
              "logo": "https://www.koricare.kr/koricare_main_logo_nobg.png",
              "sameAs": [
                "https://m.me/theokoricare",
                "https://line.me/R/ti/p/@768mkjml",
                "https://www.youtube.com/@KoriCare",
                "https://www.tiktok.com/@koricare.kr"
              ],
              "description": "Kori Care takes on everyday, labor, visa and medical matters for foreign residents in Korea, assigns each case to the right expert and manages it to completion.",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer support",
                "availableLanguage": ["Thai", "Korean", "English"]
              }
            })
          }}
        />
      </head>
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
