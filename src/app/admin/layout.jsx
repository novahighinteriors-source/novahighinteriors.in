import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export default function AdminLayout({ children }) {
  return (
    <div
      className={`${poppins.variable} admin-poppins`}
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {children}
    </div>
  );
}
