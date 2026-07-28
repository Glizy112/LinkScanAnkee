import "./globals.css";
import { MascotProvider } from "./components/mascot/MascotContext";
import ScanLinkBuddy from "./components/mascot/ScanLinkBuddy";

export const metadata = {
  title: "Risk Assessment Engine",
  description: "Final Year Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MascotProvider>
          {children}
          <ScanLinkBuddy />
        </MascotProvider>
      </body>
    </html>
  );
}