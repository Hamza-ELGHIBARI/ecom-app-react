import { useState } from "react";
import DeliveryContext from "./DeliveryContext";


export function DeliveryProvider({ children }) {
  const [address, setAddress] = useState(null);

  return (
    <DeliveryContext.Provider value={{ address, setAddress }}>
      {children}
    </DeliveryContext.Provider>
  );
}

