import React from 'react';
import './Badge.css';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
    size?: 'sm' | 'md';
    children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
        const classes = [
            'rn-badge',
            `rn-badge--${variant}`,
            `rn-badge--${size}`,
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <span ref={ref} className={classes} {...props}>
                {children}
            </span>
        );
    }
);

Badge.displayName = 'Badge';
