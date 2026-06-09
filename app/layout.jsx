import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://thecombkalafamilysalon.com"),
  title: "THE COMBKALA FAMILY SALON | Premium Salon in Katihar, Bihar",
  description:
    "Katihar's premium family salon for professional hair, beauty, grooming, bridal services, keratin, hair spa, D-Tan, waxing, and children's haircuts.",
  keywords: [
    "Combkala Family Salon",
    "salon in Katihar",
    "family salon Katihar",
    "haircut Katihar",
    "bridal salon Katihar",
    "beauty salon Bihar"
  ],
  openGraph: {
    title: "THE COMBKALA FAMILY SALON",
    description:
      "Professional Hair, Beauty & Grooming Services trusted by 90+ happy customers with 4.9 reviews.",
    images: ["/images/hero-salon.png"],
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
