// TradingView UDF datafeed config (was app/api/config/route.ts).
import { json } from "./_graphql";

export const onRequestGet = () =>
  json({
    supported_resolutions: ["1", "5", "15", "30", "60", "1D", "1W", "1M"],
    supports_group_request: true,
    supports_marks: false,
    supports_search: false,
    supports_timescale_marks: false,
    supports_time: false,
  });
