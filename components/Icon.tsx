import React from 'react';
import {
  Bank,
  Cloud,
  Colorfilter,
  Command,
  Cpu,
  DocumentFilter,
  DocumentText,
  Global,
  Grid9,
  Hierarchy,
  Mobile,
  PenTool,
  SearchNormal,
  ShieldTick,
  Shop,
  StatusUp,
  TickCircle,
  TruckFast,
  UserTick,
} from 'iconsax-reactjs';
import { IconName } from '../types';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const ICONS: Record<IconName, React.ComponentType<{ size?: number | string; className?: string }>> = {
  globe: Global,
  smartphone: Mobile,
  cpu: Cpu,
  search: SearchNormal,
  palette: Colorfilter,
  shoppingBag: Shop,
  server: Cloud,
  userCheck: UserTick,
  fileText: DocumentText,
  shieldCheck: ShieldTick,
  fileSearch: DocumentFilter,
  penTool: PenTool,
  terminal: Command,
  checkCircle: TickCircle,
  rocket: StatusUp,
  building: Bank,
  grid: Grid9,
  layers: Hierarchy,
  truckFast: TruckFast,
};

const Icon: React.FC<IconProps> = ({ name, size = 24, className }) => {
  const Component = ICONS[name];
  return <Component size={size} className={className} aria-hidden="true" />;
};

export default Icon;
