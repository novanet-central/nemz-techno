export const siteHostname = "www.nemzetitechnokrata.hu";
export const siteUrl = `https://${siteHostname}`;
export const organizationName = "Nemzeti Technokrata";
export const siteDescription =
  "Geopolitikai és stratégiai elemzés: tárgyilagos elemzés magyar szemszögből.";
export const organizationId = `${siteUrl}/#organization`;

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}
