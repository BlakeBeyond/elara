import { ReactNode } from 'react';

interface MetricTileProps {
  value: string;
  label: string;
  className?: string;
}

export function MetricTile({ value, label, className = '' }: MetricTileProps) {
  return (
    <div className={`text-center ${className}`}>
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`bg-white border border-border rounded-xl p-6 shadow-soft ${
        hover ? 'transition-all hover:shadow-soft-lg hover:border-primary/30 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({ title, subtitle, align = 'center' }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}

interface TechnicalLabelProps {
  children: ReactNode;
}

export function TechnicalLabel({ children }: TechnicalLabelProps) {
  return (
    <code className="px-3 py-1 rounded bg-muted/50 text-sm font-mono text-secondary border border-border">
      {children}
    </code>
  );
}