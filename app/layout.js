import "./globals.css";

export const metadata = {
  title: "Small Steps",
  description: "Small steps toward goals you choose, at your own pace. Free for everyone.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
