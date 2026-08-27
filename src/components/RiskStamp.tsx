import React from 'react';
import { RiskLevel } from '../types';
import { CheckCircle2, ShieldAlert, AlertTriangle, HelpCircle, AlertOctagon, CheckCheck } from 'lucide-react';

interface RiskStampProps {
  level: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
  isPrecleared?: boolean;
}

export const RiskStamp: React.FC<RiskStampProps> = ({
  level,
  size = 'md',
  showIcon = true,
  className = '',
  isPrecleared = false
}) => {
  let stampClass = 'ink-stamp-unresolved';
  let label = 'NEEDS REVIEW';
  let Icon = HelpCircle;

  if (isPrecleared || level === 'CLEARED') {
    stampClass = 'ink-stamp-cleared';
    label = 'CLEARED';
    Icon = CheckCheck;
  } else if (level === 'LOW') {
    stampClass = 'ink-stamp-low';
    label = 'LOW RISK';
    Icon = CheckCircle2;
  } else if (level === 'MEDIUM') {
    stampClass = 'ink-stamp-medium';
    label = 'MEDIUM RISK';
    Icon = AlertTriangle;
  } else if (level === 'HIGH') {
    stampClass = 'ink-stamp-high';
    label = 'HIGH RISK';
    Icon = ShieldAlert;
  } else if (level === 'UNRESOLVED') {
    stampClass = 'ink-stamp-unresolved';
    label = 'UNRESOLVED';
    Icon = HelpCircle;
  } else if (level === 'ERROR') {
    stampClass = 'ink-stamp-error';
    label = 'ERROR';
    Icon = AlertOctagon;
  }

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 border rounded',
    md: 'text-[11px] px-2.5 py-1 border rounded',
    lg: 'text-xs px-3 py-1.5 border rounded font-semibold'
  };

  return (
    <span
      id={`stamp-${level.toLowerCase()}`}
      className={`ink-stamp ${stampClass} ${sizeClasses[size]} ${className}`}
      title={
        isPrecleared
          ? 'Internal Precleared License on File'
          : level === 'UNRESOLVED'
          ? 'Research exhausted without reaching 0.70 confidence threshold — requires human legal review'
          : `Automated Risk Assessment: ${label}`
      }
    >
      {showIcon && <Icon className="w-3.5 h-3.5 mr-1 inline-block shrink-0" />}
      <span>{label}</span>
    </span>
  );
};
