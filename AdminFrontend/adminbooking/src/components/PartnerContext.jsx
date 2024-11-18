import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the PartnerContext
export const PartnerContext = createContext();

// Provider component
export const PartnerProvider = ({ children }) => {
  const [partners, setPartners] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);
  const [pendingPartners, setPendingPartners] = useState([]);
  const [approvedPartners, setApprovedPartners] = useState([]);

  // Simulate fetching data and setting counts
  useEffect(() => {
    // Simulate fetching partner data
    const fetchedPartners = [
      { id: 1, partnerName: "John Doe", kycStatus: "Approved" },
      { id: 2, partnerName: "Jane Smith", kycStatus: "Pending" },
      { id: 3, partnerName: "Alex Johnson", kycStatus: "Approved" },
      { id: 4, partnerName: "Maria Garcia", kycStatus: "Rejected" },
      { id: 5, partnerName: "Chris Lee", kycStatus: "Pending" },
    ];

    setPartners(fetchedPartners);

    // Filter pending and approved partners
    const pending = fetchedPartners.filter(partner => partner.kycStatus === "Pending");
    const approved = fetchedPartners.filter(partner => partner.kycStatus === "Approved");

    // Update counts and lists
    setPendingCount(pending.length);
    setApprovedCount(approved.length);
    setPendingPartners(pending);
    setApprovedPartners(approved);
  }, []); // Only run once on mount

  // Provide the context value to children
  return (
    <PartnerContext.Provider value={{ 
      partners, // Send all partners
      pendingCount, 
      approvedCount, 
      pendingPartners, 
      approvedPartners 
    }}>
      {children}
    </PartnerContext.Provider>
  );
};

// Custom hook to use the PartnerContext
export const usePartnerContext = () => useContext(PartnerContext);
