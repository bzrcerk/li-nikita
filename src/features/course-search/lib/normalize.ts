// Kazakh letters have no Unicode decomposition, so fold them to their Russian look-alikes by hand.
const kazakh: Record<string, string> = { ә: "а", ғ: "г", қ: "к", ң: "н", ө: "о", ұ: "у", ү: "у", һ: "х", і: "и" };

/** Case- and diacritic-insensitive form for matching (й→и, ё→е, қ→к, é→e); spaces and dashes dropped. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[әғқңөұүһі]/g, (c) => kazakh[c] ?? c)
    .replace(/[\s\-–—]+/g, "");
}
