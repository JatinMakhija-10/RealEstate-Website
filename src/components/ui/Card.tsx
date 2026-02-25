import React from 'react';
import './Card.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    variant?: 'elevated' | 'outline' | 'glass';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    (
        {
            className = '',
            children,
            variant = 'elevated',
            padding = 'md',
            hoverEffect = false,
            ...props
        },
        ref
    ) => {
        const classes = [
            'rn-card',
            `rn-card--${variant}`,
            `rn-card--p-${padding}`,
            hoverEffect ? 'hover-lift' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div ref={ref} className={classes} {...props}>
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';
