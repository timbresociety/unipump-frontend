// TradingView UDF bars (was app/api/history/route.ts).
import { GET_ALL_SALES, getTokenPriceData, graphql, json } from "./_graphql";

export const onRequestGet = async ({ request }: { request: Request }) => {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const resolution = searchParams.get("resolution");
  const symbol = searchParams.get("symbol");

  if (!from || !to || !resolution || !symbol) {
    return new Response("Pass from", { status: 400 });
  }

  let items: any[];
  try {
    const sales = (await graphql(GET_ALL_SALES)).uniPumpCreatorSaless.items as any[];
    const token = sales.find((s) => s.symbol?.toLowerCase() === symbol.toLowerCase());
    if (!token?.memeTokenAddress) {
      return new Response("Invalid symbol", { status: 400 });
    }
    items = (await graphql(getTokenPriceData(token.memeTokenAddress, parseInt(from), parseInt(to))))
      .minBuckets.items;
  } catch {
    return json({ s: "error", errmsg: "indexer unavailable" }, 502);
  }

  return json({
    t: items.map((d) => d.time),
    o: items.map((d) => d.open),
    h: items.map((d) => d.high),
    l: items.map((d) => d.low),
    c: items.map((d) => d.close),
    s: items.length === 0 ? "no_data" : "ok",
  });
};
