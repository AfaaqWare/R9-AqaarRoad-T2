
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { AddPropertyDetailsPayload } from "./AddPropertyDetails-types";

interface PropertyDetailsContextType {
  propertyDetails: AddPropertyDetailsPayload | null;
  setPropertyDetails: (data: AddPropertyDetailsPayload) => void;
  clearPropertyDetails: () => void;
}

const PropertyDetailsContext =
  createContext<PropertyDetailsContextType | undefined>(undefined);

export function PropertyDetailsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [propertyDetails, setPropertyDetails] =
    useState<AddPropertyDetailsPayload | null>(null);
      const clearPropertyDetails = () => {
    setPropertyDetails(null);
  };

  return (
    <PropertyDetailsContext.Provider
     value={{
    propertyDetails,
    setPropertyDetails,
    clearPropertyDetails,
  }}
    >
      {children}
    </PropertyDetailsContext.Provider>
  );
}

export function usePropertyDetails() {
  const context = useContext(PropertyDetailsContext);

  if (!context) {
    throw new Error(
      "usePropertyDetails must be used within PropertyDetailsProvider"
    );
  }

  return context;
}
