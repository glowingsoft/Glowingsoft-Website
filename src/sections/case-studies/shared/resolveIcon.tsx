import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Calculator,
  CreditCard,
  Crown,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  Headphones,
  KeyRound,
  Landmark,
  Library,
  Lock,
  PieChart,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';

// Only icons actually used across the case-study data files are registered here (by name,
// tree-shaken normally) — resist the urge to `import * as` from lucide-react for this, it
// would pull the whole icon set into the bundle since string-keyed lookups can't be
// statically analyzed for tree-shaking.
const iconRegistry = {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Calculator,
  CreditCard,
  Crown,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  Headphones,
  KeyRound,
  Landmark,
  Library,
  Lock,
  PieChart,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  Zap,
} as const;

export type LucideIconName = keyof typeof iconRegistry;

export const resolveIcon = (name: LucideIconName) => iconRegistry[name];

const Icon = ({ name, className }: { name: LucideIconName; className?: string }) => {
  const IconComponent = resolveIcon(name);
  return <IconComponent className={className} />;
};

export default Icon;
