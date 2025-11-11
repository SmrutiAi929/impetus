"use client";

import React, { createContext, useContext, useState, FC, PropsWithChildren } from 'react';

export interface DataPoint {
  id: string;
  name: string;
  value: string | null;
  status: 'pending' | 'captured' | 'verified';
  timestamp?: Date;
}

interface DataCollectionContextValue {
  capturedData: DataPoint[];
  captureDataPoint: (dataId: string, value: string, status?: 'captured' | 'verified') => void;
  updateDataPoint: (dataId: string, updates: Partial<DataPoint>) => void;
  resetAllData: () => void;
  getCompletionPercentage: () => number;
  getCapturedCount: () => number;
  exportData: () => any;
}

const DataCollectionContext = createContext<DataCollectionContextValue | undefined>(undefined);

export const useDataCollection = () => {
  const context = useContext(DataCollectionContext);
  if (context === undefined) {
    throw new Error('useDataCollection must be used within a DataCollectionProvider');
  }
  return context;
};

export const DataCollectionProvider: FC<PropsWithChildren> = ({ children }) => {
  // Simplified store data capture for Impetus
  const storeVerificationData: DataPoint[] = [
    { id: 'store_id', name: 'Store ID', value: null, status: 'pending' },
    { id: 'address_line_1', name: 'Address Line 1', value: null, status: 'pending' },
    { id: 'city', name: 'City', value: null, status: 'pending' },
    { id: 'phone_with_std', name: 'Phone with STD', value: null, status: 'pending' },
    { id: 'payment_methods', name: 'Payment Methods', value: null, status: 'pending' },
  ];

  // IDFC Loan Recovery data (removed unwanted fields)
  const idfcLoanRecoveryData: DataPoint[] = [
    { id: 'principal_amount', name: 'Principal Amount', value: null, status: 'pending' },
    { id: 'total_outstanding', name: 'Total Outstanding', value: null, status: 'pending' },
    { id: 'amount_agreed', name: 'Amount Agreed', value: null, status: 'pending' },
    { id: 'agreed_date', name: 'Agreed Date', value: null, status: 'pending' },
    { id: 'payment_type', name: 'Payment Type', value: null, status: 'pending' },
    { id: 'mode_of_payment', name: 'Mode of Payment', value: null, status: 'pending' },
    { id: 'settlement_amount', name: 'Settlement Amount', value: null, status: 'pending' },
    { id: 'escalation', name: 'Escalation', value: null, status: 'pending' },
    { id: 'delay_reason', name: 'Delay Reason', value: null, status: 'pending' },
    { id: 'recommended_action', name: 'Recommended Action', value: null, status: 'pending' },
  ];

  // Start with default data to avoid hydration issues
  const [capturedData, setCapturedData] = useState<DataPoint[]>(storeVerificationData);

  // Update data when scenario changes (client-side only)
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const agentConfig = urlParams.get('agentConfig');
      if (agentConfig === 'IDFCFirstCapital') {
        setCapturedData(idfcLoanRecoveryData);
      } else {
        setCapturedData(storeVerificationData);
      }
    }
  }, []);

  const captureDataPoint = (dataId: string, value: string, status: 'captured' | 'verified' = 'captured') => {
    console.log(`[DataCollection] Capturing ${dataId}: ${value}`);
    setCapturedData(prev => prev.map(item => 
      item.id === dataId 
        ? { ...item, value, status, timestamp: new Date() }
        : item
    ));
  };

  const updateDataPoint = (dataId: string, updates: Partial<DataPoint>) => {
    setCapturedData(prev => prev.map(item => 
      item.id === dataId 
        ? { ...item, ...updates, timestamp: new Date() }
        : item
    ));
  };

  const resetAllData = () => {
    setCapturedData(prev => prev.map(item => ({
      ...item,
      value: null,
      status: 'pending' as const,
      timestamp: undefined
    })));
  };

  const getCompletionPercentage = () => {
    const capturedCount = capturedData.filter(item => item.status === 'captured' || item.status === 'verified').length;
    return Math.round((capturedCount / capturedData.length) * 100);
  };

  const getCapturedCount = () => {
    return capturedData.filter(item => item.status === 'captured' || item.status === 'verified').length;
  };

  const exportData = () => {
    return capturedData
      .filter(item => item.value)
      .reduce((acc, item) => {
        acc[item.name] = {
          value: item.value,
          timestamp: item.timestamp?.toISOString(),
          status: item.status
        };
        return acc;
      }, {} as any);
  };

  const value: DataCollectionContextValue = {
    capturedData,
    captureDataPoint,
    updateDataPoint,
    resetAllData,
    getCompletionPercentage,
    getCapturedCount,
    exportData,
  };

  return (
    <DataCollectionContext.Provider value={value}>
      {children}
    </DataCollectionContext.Provider>
  );
}; 