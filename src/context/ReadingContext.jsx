import { createContext, useContext, useState } from "react";

const ReadingContext = createContext(null);

export default function ReadingProvider({ children }) {

  return (
    <ReadingContext.Provider
      value={{
       
      }}
    >
        {children}
    </ReadingContext.Provider>
  );
}
import React from 'react'

export  function useRead() {
  const context = useContext(ReadingContext);
    return context;
}
