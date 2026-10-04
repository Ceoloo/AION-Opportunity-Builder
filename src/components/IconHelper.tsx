import React from 'react';
import {
  PenTool,
  Video,
  Palette,
  Code2,
  MessageSquareShare,
  Workflow,
  Search,
  Mic,
  Bot,
  Sparkles,
  Store,
  ShoppingBag,
  Activity,
  TrendingUp,
  GraduationCap,
  Zap,
  Layers,
  Rocket,
  ShieldCheck,
  Shield,
  MessageCircle,
  PhoneCall,
  Award,
  EyeOff,
  FileText,
  Smartphone,
  Flame,
  User,
  Cpu,
  Terminal,
  Briefcase,
  Package,
  Users,
  Boxes,
  Compass,
  CheckCircle2,
  LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.FC<LucideProps>> = {
  PenTool,
  Video,
  Palette,
  Code2,
  MessageSquareShare,
  Workflow,
  Search,
  Mic,
  Bot,
  Sparkles,
  Store,
  ShoppingBag,
  Activity,
  TrendingUp,
  GraduationCap,
  Zap,
  Layers,
  Rocket,
  ShieldCheck,
  Shield,
  MessageCircle,
  PhoneCall,
  Award,
  EyeOff,
  FileText,
  Smartphone,
  Flame,
  User,
  Cpu,
  Terminal,
  Briefcase,
  Package,
  Users,
  Boxes,
  Compass,
  CheckCircle2,
};

interface IconHelperProps extends LucideProps {
  name?: string;
  fallback?: React.FC<LucideProps>;
}

export const IconHelper: React.FC<IconHelperProps> = ({ name, fallback = Sparkles, ...props }) => {
  if (!name) {
    const FallbackComponent = fallback;
    return <FallbackComponent {...props} />;
  }
  const Component = iconMap[name] || fallback;
  return <Component {...props} />;
};
