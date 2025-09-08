import { fetchWithAuth } from "../services/http";

export interface Option {
  code: string;
  name: string;
}

export interface OptionSet {
  id: string;
  name: string;
  options: Option[];
}

let cachedOptionSets: Record<string, OptionSet> | null = null;

export async function getOptionSetsMap(): Promise<Record<string, OptionSet>> {
  if (cachedOptionSets) return cachedOptionSets;
  
  const res = await fetchWithAuth("/optionSets?pageSize=200&fields=id,name,options[code,name]");
  cachedOptionSets = {};
  for (const de of res.optionSets || []) {
    cachedOptionSets[de.id] = {
      id: de.id,
      name: de.name,
      options: de.options.map(opt => ({
        code: opt.code,
        name: opt.name
      }))
    };
  }
  
  return cachedOptionSets;
}
