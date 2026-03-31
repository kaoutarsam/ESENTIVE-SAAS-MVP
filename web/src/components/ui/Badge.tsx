import React from 'react';

type BadgeStatus = 'VERT' | 'ORANGE' | 'ROUGE' | 'PENDING';

interface BadgeProps {
  status: BadgeStatus;
}

export function Badge({ status }: BadgeProps) {
  const getStatusClasses = (s: BadgeStatus) => {
    switch (s) {
      case 'VERT':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'ORANGE':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'ROUGE':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'PENDING':
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (s: BadgeStatus) => {
    return s === 'PENDING' ? 'ONBOARDING' : s;
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getStatusClasses(
        status
      )}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
