import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Pressable, Text, View } from 'react-native';

const buttonVariants = cva(
    'group flex items-center justify-center rounded-md text-sm font-medium transition-colors disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'bg-primary text-primary-foreground active:opacity-90',
                destructive: 'bg-destructive text-destructive-foreground active:opacity-90',
                outline: 'border border-input bg-background active:bg-accent active:text-accent-foreground',
                secondary: 'bg-secondary text-secondary-foreground active:opacity-80',
                ghost: 'active:bg-accent active:text-accent-foreground',
                link: 'text-primary underline-offset-4 active:underline',
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-9 rounded-md px-3',
                lg: 'h-11 rounded-md px-8',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
);

interface ButtonProps
    extends React.ComponentPropsWithoutRef<typeof Pressable>,
    VariantProps<typeof buttonVariants> {
    label?: string;
    labelClasses?: string;
}

const Button = React.forwardRef<View, ButtonProps>(
    ({ className, variant, size, label, labelClasses, children, ...props }, ref) => {
        return (
            <Pressable
                ref={ref}
                className={cn(buttonVariants({ variant, size, className }))}
                {...props}
            >
                {label ? (
                    <Text className={cn('text-current', labelClasses)}>{label}</Text>
                ) : (
                    children
                )}
            </Pressable>
        );
    }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
