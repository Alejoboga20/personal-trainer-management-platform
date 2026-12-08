import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { fieldClasses } from './field-styles';

function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClasses, 'field-sizing-content min-h-24 px-3.5 py-2.5', className)}
      {...props}
    />
  );
}

export { Textarea };
