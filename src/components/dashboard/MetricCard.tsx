import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  badge?: {
    text: string;
    variant: 'positive' | 'negative' | 'neutral';
  };
  children?: React.ReactNode;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  badge,
  children,
  className = ""
}) => {
  const getBadgeColor = (variant: string) => {
    switch (variant) {
      case 'positive':
        return 'bg-transparent text-[#078738] font-medium text-base p-0';
      case 'negative':
        return 'bg-transparent text-red-600 font-medium text-base p-0';
      default:
        return 'bg-transparent text-[#4c7299] font-medium text-base p-0';
    }
  };

  return (
    <Card className={`flex-1 min-w-72 border-[#cedbe8] ${className}`}>
      <CardContent className="p-6 flex flex-col gap-2">
        <div className="flex flex-col w-full">
          <h3 className="font-medium text-[#0c141c] text-base leading-6 font-['Inter',Helvetica]">
            {title}
          </h3>
        </div>

        <div className="flex flex-col w-full">
          <p className="font-bold text-[#0c141c] text-[32px] leading-10 font-['Inter',Helvetica]">
            {value}
          </p>
        </div>

        <div className="flex items-center gap-1 w-full">
          <span className="font-normal text-[#4c7299] text-base leading-6 font-['Inter',Helvetica]">
            {subtitle}
          </span>
          {badge && (
            <Badge className={getBadgeColor(badge.variant)}>
              {badge.text}
            </Badge>
          )}
        </div>

        {children && (
          <div className="flex min-h-[180px] w-full">
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  );
};