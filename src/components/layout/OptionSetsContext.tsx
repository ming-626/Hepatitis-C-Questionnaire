
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getOptionSetsMap } from '../../hooks/optionSets';

interface Option {
  code: string;
  name: string;
}

interface OptionSet {
  id: string;
  name: string;
  options: Option[];
}

interface OptionSetsContextType {
  dataMap: Map<string, OptionSet>;
}

const OptionSetsContext = createContext<OptionSetsContextType | undefined>(undefined);

export const OptionSetsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<OptionSetsContextType>({
    dataMap: new Map()
  });

  useEffect(() => {
    const fetchOptionSets = async () => {
      try {
        const optionMap = await getOptionSetsMap();
        const map = new Map<string, OptionSet>();
        Object.entries(optionMap).forEach(([key, value]) => map.set(key, value));
        console.log(1111,map)
        setState({ dataMap: map });
      } catch (err) {
        setState({dataMap: new Map()});
      }
    };

    fetchOptionSets();
  }, []);

  return (
    <OptionSetsContext.Provider value={state}>
      {children}
    </OptionSetsContext.Provider>
  );
};

export const useOptionSets = (): OptionSetsContextType => {
  const context = useContext(OptionSetsContext);
  if (context === undefined) {
    throw new Error('useOptionSets must be used within an OptionSetsProvider');
  }
  return context;
};
