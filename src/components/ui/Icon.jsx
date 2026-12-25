import { HugeiconsIcon } from '@hugeicons/react';
import {
  AiBrain01Icon,
  ArrowExpand01Icon,
  ArrowShrink01Icon,
  ArrowUp02Icon,
  ArrowUpRight01Icon,
  BrowserIcon,
  Certificate01Icon,
  CloudIcon,
  CodeIcon,
  Download04Icon,
  Database01Icon,
  FactoryIcon,
  FileTextIcon,
  GraduationCapIcon,
  MailAtSign01Icon,
  MenuIcon,
  NetworkIcon,
  PlusSignIcon,
  RefreshIcon,
  Rocket01Icon,
  SendIcon,
  ServerStack01Icon,
  SparklesIcon,
  StopIcon,
  TerminalIcon,
  UserGroupIcon,
  XIcon,
} from '@hugeicons/core-free-icons';

// Maps string icon names (used in src/data + JSX) to HugeIcons free components.
const iconMap = {
  arrow_outward: ArrowUpRight01Icon,
  send: SendIcon,
  arrow_up: ArrowUp02Icon,
  stop: StopIcon,
  refresh: RefreshIcon,
  description: FileTextIcon,
  code: CodeIcon,
  download: Download04Icon,
  menu: MenuIcon,
  maximize: ArrowExpand01Icon,
  minimize: ArrowShrink01Icon,
  close: XIcon,
  plus: PlusSignIcon,
  alternate_email: MailAtSign01Icon,
  hub: NetworkIcon,
  terminal: TerminalIcon,
  smart_toy: AiBrain01Icon,
  sparkle: SparklesIcon,
  dns: ServerStack01Icon,
  web: BrowserIcon,
  database: Database01Icon,
  cloud: CloudIcon,
  workspace_premium: Certificate01Icon,
  rocket_launch: Rocket01Icon,
  factory: FactoryIcon,
  school: GraduationCapIcon,
  groups: UserGroupIcon,
};

export default function Icon({ name, size = 24, strokeWidth = 1.5, className = '', ...props }) {
  const Component = iconMap[name];
  if (!Component) return null;
  return (
    <HugeiconsIcon
      icon={Component}
      size={size}
      color="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      {...props}
    />
  );
}
