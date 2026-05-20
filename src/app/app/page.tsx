import Script from "next/script";
import { MiniAppGame } from "@/components/miniapp-game";

export default function TelegramAppPage() {
  return (
    <>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      <MiniAppGame />
    </>
  );
}
