export function parseJsonForShelf(data) {
  const offers = data.availabilityFeed?.onDemandOfferings || [];
  const productions = data.contentFeed?.productions || [];

  const productionMap = productions.reduce((acc, prod) => {
    acc[prod.id] = prod;
    return acc;
  }, {});

  return offers.map((offer) => {
    const productionId = offer.production?.id;
    const production = productionMap[productionId];

    const title = production?.primaryTitle?.localizedStrings?.[0]?.text || "Untitled";
    const image = production?.posterImages?.[0]?.url || "";
    const date = offer.availability?.start || "";

    return {
      date,
      title,
      image,
      highlight: offer.payStructure === "Subscription"
    };
  });
}
