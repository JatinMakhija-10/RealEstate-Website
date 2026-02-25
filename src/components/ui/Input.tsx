import React, { useId } from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className = '',
            label,
            error,
            helperText,
            leftIcon,
            rightIcon,
            fullWidth = false,
            id,
            ...props
        },
        ref
    ) => {
        const generatedId = useId();
        const inputId = id || generatedId;

        const containerClasses = [
            'rn-input-group',
            fullWidth ? 'rn-input-group--full' : '',
            error ? 'rn-input-group--error' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        const wrapperClasses = [
            'rn-input-wrapper',
            leftIcon ? 'rn-input-wrapper--has-left' : '',
            rightIcon ? 'rn-input-wrapper--has-right' : '',
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className={containerClasses}>
                {label && (
                    <label htmlFor={inputId} className="rn-input-label">
                        {label}
                        {props.required && <span className="rn-input-required">*</span>}
                    </label>
                )}

                <div className={wrapperClasses}>
                    {leftIcon && <div className="rn-input-icon rn-input-icon--left">{leftIcon}</div>}

                    <input
                        ref={ref}
                        id={inputId}
                        className="rn-input"
                        aria-invalid={!!error}
                        aria-describedby={
                            error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
                        }
                        {...props}
                    />

                    {rightIcon && <div className="rn-input-icon rn-input-icon--right">{rightIcon}</div>}
                </div>

                {error && (
                    <span id={`${inputId}-error`} className="rn-input-error-msg">
                        {error}
                    </span>
                )}
                {helperText && !error && (
                    <span id={`${inputId}-helper`} className="rn-input-helper-msg">
                        {helperText}
                    </span>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
