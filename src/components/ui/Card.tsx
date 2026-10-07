import type React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <div
      className={`rounded-lg border border-gray-200 bg-white shadow-sm ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = '',
}) => {
  return <div className={`p-6 pb-0 ${className}`}>{children}</div>;
};

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className = '',
}) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className = '',
}) => {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
};

// Usage example:
/*
<Card className="max-w-sm">
  <CardHeader>
    <h3 className="text-lg font-semibold">Card Title</h3>
    <p className="text-gray-600">Card description</p>
  </CardHeader>
  <CardContent>
    <p>Your card content goes here</p>
  </CardContent>
  <CardFooter>
    <button className="bg-blue-500 text-white px-4 py-2 rounded">
      Action Button
    </button>
  </CardFooter>
</Card>
*/
