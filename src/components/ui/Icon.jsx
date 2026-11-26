import {
  Briefcase, UserRoundCheck, RefreshCcw, LineChart, ShieldCheck, Rocket, Handshake, TrendingUp,
  Building2, MapPin, Users, UserPlus, Share2, Mail, Phone, Clock, FileText, MessageSquare, Lock,
} from 'lucide-react';

/** Permite referenciar íconos por nombre desde los archivos de datos */
const ICONS = {
  Briefcase, UserRoundCheck, RefreshCcw, LineChart, ShieldCheck, Rocket, Handshake, TrendingUp,
  Building2, MapPin, Users, UserPlus, Share2, Mail, Phone, Clock, FileText, MessageSquare, Lock,
};

export default function Icon({ name, size = 24, ...rest }) {
  const Component = ICONS[name];
  return Component ? <Component size={size} aria-hidden="true" {...rest} /> : null;
}
