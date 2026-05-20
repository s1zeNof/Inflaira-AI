import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "prototype",
    balance_source: "local-demo",
    token: {
      points_symbol: "AIRA",
      future_jetton_symbol: "AIRA",
      chain: "TON",
    },
    note: "Production must store balances server-side and validate Telegram initData.",
  });
}
