// Same indexer the Apollo client in lib/client.ts talks to.
const GRAPHQL_URL = "https://drop.vivek.ink";

export const GET_ALL_SALES = `
  query GetAllSales {
    uniPumpCreatorSaless {
      items { memeTokenAddress name bio symbol createdBy isUSDCToken0 imageUri discord twitter }
    }
  }
`;

export const getTokenPriceData = (tokenAddress: string, idGte: number, idLte: number) => `
  query GetAllSales {
    minBuckets(where: { tokenAddress: "${tokenAddress}", id_gte: ${idGte}, id_lte: ${idLte} }) {
      items { open low id high count close average tokenAddress }
    }
  }
`;

export async function graphql(query: string): Promise<any> {
  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ query }),
  });
  const body = (await res.json()) as { data?: any; errors?: unknown };
  if (!body.data) throw new Error("GraphQL request failed");
  return body.data;
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
