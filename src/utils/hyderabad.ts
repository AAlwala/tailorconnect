export const HYDERABAD_CITY = "hyderabad";

export const HYDERABAD_CITY_LABEL = "Hyderabad";

export const HYDERABAD_AREAS = [
  "Banjara Hills",
  "Jubilee Hills",
  "Madhapur",
  "Kondapur",
  "Gachibowli",
  "Hitech City",
  "Kukatpally",
  "Ameerpet",
  "Begumpet",
  "Secunderabad",
  "Mehdipatnam",
  "Tolichowki",
  "Manikonda",
  "Miyapur",
  "Nallagandla",
  "Financial District",
  "Khairatabad",
  "Somajiguda",
  "Himayatnagar",
  "Abids",
  "Dilsukhnagar",
  "LB Nagar",
  "Uppal",
  "Malkajgiri",
];

export const HYDERABAD_AREA_VALUES = HYDERABAD_AREAS.map((a) => a.toLowerCase());

export function formatAreaLabel(areaValue: string): string {
  const match = HYDERABAD_AREAS.find((a) => a.toLowerCase() === areaValue);
  return match || areaValue;
}
