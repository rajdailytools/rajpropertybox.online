import {
  ArrowLeftRight,
  Building,
  Building2,
  Calculator,
  Compass,
  FileCheck2,
  FileSpreadsheet,
  Hammer,
  HardHat,
  Home,
  KeyRound,
  Landmark,
  Layers,
  LayoutGrid,
  PaintBucket,
  Percent,
  Receipt,
  Ruler,
  Scale,
  Stamp,
  TrendingUp,
  Wallet,
} from 'lucide-react';

const ICON_MAP: Record<string, typeof Home> = {
  ArrowLeftRight,
  Building,
  Building2,
  Calculator,
  Compass,
  FileCheck2,
  FileSpreadsheet,
  Hammer,
  HardHat,
  Home,
  KeyRound,
  Landmark,
  Layers,
  LayoutGrid,
  PaintBucket,
  Percent,
  Receipt,
  Ruler,
  Scale,
  Stamp,
  TrendingUp,
  Wallet,
};

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'w-5 h-5' }: ToolIconProps) {
  const Icon = ICON_MAP[name] ?? Calculator;
  return <Icon className={className} aria-hidden="true" />;
}
