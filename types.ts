import React from 'react';

export type Status = 'Completada' | 'No reportada';

export interface ReportData {
  id: string;
  month: string;
  agency: string;
  cut1: Status;
  cut2: Status;
}

export interface FilterState {
  month: string;
  agency: string;
  status: string;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
  color: 'blue' | 'green' | 'red' | 'yellow';
}