import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: "#006684",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Tekno Home Services | Spesialis Servis Water Heater, Stove & Coocker Hood",
  description: "Spesialis Service Water Heater, Stove (Kompor Gas & Listrik) & Cooker Hood Panggilan. Teknisi Ahli, Pengerjaan di Tempat, Suku Cadang Original & Bergaransi Resmi.",
  keywords: "servis water heater, service water heater, servis kompor gas, service kompor tanam, service kompor induksi, servis cooker hood, service exhaust dapur, perbaikan kompor, teknisi water heater ariston, modena, rinnai, tekno home services",
  metadataBase: new URL("https://www.teknohomeservice.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tekno Home Services | Solusi Servis Water Heater, Stove & Coocker Hood",
    description: "Service water heater, stove (kompor), dan coocker hood profesional 24 jam. Teknisi berpengalaman, respon cepat, dan bergaransi resmi.",
    url: "https://www.teknohomeservice.com",
    siteName: "Tekno Home",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tekno Home Services | Servis Water Heater, Stove & Coocker Hood",
    description: "Service water heater, stove (kompor), dan coocker hood profesional 24 jam. Teknisi berpengalaman, respon cepat, dan bergaransi resmi.",
  },
  icons: {
    icon: [
      { url: '/icon.png' },
      { url: '/icon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/icon.png' },
    ],
  },
  verification: {
    google: [
      "j-z1ZgKLlFTs_8oU3JS7uc0aYpmoygTHlfQjbghgLNQ",
      "wBp-Sk22NGNKx2Oaz2hb1e0odWczOvY6boj0wZYwuus",
    ],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://cdn-uicons.flaticon.com" crossOrigin="anonymous" />
        <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/2.1.0/uicons-regular-rounded/css/uicons-regular-rounded.css' />
        <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/2.1.0/uicons-solid-rounded/css/uicons-solid-rounded.css' />
        <link rel='stylesheet' href='https://cdn-uicons.flaticon.com/2.1.0/uicons-brands/css/uicons-brands.css' />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Tekno Home Services",
              "image": "https://www.teknohomeservice.com/logos1.png",
              "@id": "https://www.teknohomeservice.com",
              "url": "https://www.teknohomeservice.com",
              "telephone": "+628815446302",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jl. Gunungsari No.15, Sawunggaling",
                "addressLocality": "Surabaya",
                "postalCode": "60242",
                "addressCountry": "ID"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -7.303641,
                "longitude": 112.723635
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              }
            })
          }}
        />
      </head>

      <body className="min-h-full flex flex-col bg-surface text-on-surface" suppressHydrationWarning>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P692QBPN"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P692QBPN');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
