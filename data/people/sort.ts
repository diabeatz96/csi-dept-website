// Display order for the people page: professors by last name, everyone else by first name.

// Fixed locale so the server and browser always produce the same order
const compareNames = (a: { name: string }, b: { name: string }): number => {
  return a.name.localeCompare(b.name, "en");
};

// Names are stored "First Last", so the last word is the last name
const lastName = (name: string): string => name.trim().split(/\s+/).pop() ?? name;

// Same last name (e.g. several Zhangs) falls back to first name
const compareLastNames = (a: { name: string }, b: { name: string }): number => {
  return lastName(a.name).localeCompare(lastName(b.name), "en") || compareNames(a, b);
};

// Names are stored "First Last", so this orders by first name
export const sortByName = <T extends { name: string }>(people: T[]): T[] => {
  return [...people].sort(compareNames);
};

export const sortByLastName = <T extends { name: string }>(people: T[]): T[] => {
  return [...people].sort(compareLastNames);
};
