"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { CloudProvider } from "@/types/resource";

interface CloudContextType {
  cloudProvider: CloudProvider;
  setCloudProvider: (provider: CloudProvider) => void;
}

const CloudContext = createContext<CloudContextType | undefined>(undefined);

interface CloudProviderProps {
  children: ReactNode;
  defaultProvider?: CloudProvider;
}

export function CloudProviderContext({ children, defaultProvider = "azure" }: CloudProviderProps) {
  const [cloudProvider, setCloudProvider] = useState<CloudProvider>(defaultProvider);

  return (
    <CloudContext.Provider value={{ cloudProvider, setCloudProvider }}>
      {children}
    </CloudContext.Provider>
  );
}

export function useCloud() {
  const context = useContext(CloudContext);
  if (context === undefined) {
    throw new Error("useCloud must be used within a CloudProviderContext");
  }
  return context;
}
