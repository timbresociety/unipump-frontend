// TradingView UDF symbol info (was app/api/symbol_info/route.ts).
import { GET_ALL_SALES, graphql, json } from "./_graphql";

export const onRequestGet = async () => {
  let data: any[];
  try {
    data = (await graphql(GET_ALL_SALES)).uniPumpCreatorSaless.items;
  } catch {
    return json({ s: "error", errmsg: "indexer unavailable" }, 502);
  }

  const tokenSymbols = data.map((token) => token.symbol);
  const tokenDescriptions = data.map((token) => token.bio);

  return json({
    symbol: tokenSymbols,
    description: tokenDescriptions,
    "exchange-listed": "",
    "exchange-traded": "",
    minmovement: 1,
    minmovement2: 0,
    pricescale: [1000],
    "has-dwm": true,
    "has-intraday": false,
    type: ["stock"],
    ticker: tokenSymbols,
    timezone: "America/New_York",
    "session-regular": "0000-2359",
  });
};
