import { z } from 'zod';

// Helper function to check for double quotes
const noDoubleQuotes = (value: string) => !value.includes('"');

// Generic validation schemas based on input types
export const inputSchemas = {
  // Text input validation
  text: z.string()
    .min(1, 'Required')
    .refine(noDoubleQuotes, 'Cannot contain double quotes'),
  
  // Email input validation
  email: z.string()
    .min(1, 'Required')
    .email('Invalid email')
    .refine(noDoubleQuotes, 'Cannot contain double quotes'),
  
  // Number input validation
  number: z.number()
    .int('Must be whole number')
    .min(0, 'Must be 0 or greater'),
  
  // Array input validation
  array: z.array(z.string())
    .min(1, 'At least one item required')
    .refine(
      (items) => items.every(noDoubleQuotes),
      'Items cannot contain double quotes'
    ),
  
  // Boolean input validation
  boolean: z.boolean(),
  
  // Object input validation
  object: z.record(z.any(), z.any()),    // Changed from z.record to z.record with 2 arguments to fix type error    
  
  // Null value validation
  null: z.null(),
};

// Dynamic schema builder based on data structure
export const createDynamicSchema = (data: any): z.ZodSchema => {
  if (data === null) return inputSchemas.null;
  if (typeof data === 'boolean') return inputSchemas.boolean;
  if (typeof data === 'number') return inputSchemas.number;
  
  if (typeof data === 'string') {
    // Check for double quotes first
    if (data.includes('"')) {
      return z.string().refine(() => false, 'Cannot contain double quotes');
    }
    
    // Apply appropriate validation based on content
    if (data.includes('@') && data.includes('.')) {
      return inputSchemas.email;
    }
    return inputSchemas.text;
  }
  
  if (Array.isArray(data)) {
    if (data.every(item => typeof item === 'string')) {
      return inputSchemas.array;
    }
    return z.array(z.any());
  }
  
  if (typeof data === 'object' && data !== null) {
    const schemaObject: Record<string, z.ZodSchema> = {};
    for (const [key, value] of Object.entries(data)) {
      schemaObject[key] = createDynamicSchema(value);
    }
    return z.object(schemaObject);
  }
  
  return z.any();
};

// Main validation function
export const validateJsonData = (data: unknown): { success: boolean; data?: any; errors?: string[] } => {
  try {
    const dynamicSchema = createDynamicSchema(data);
    const validatedData = dynamicSchema.parse(data);
    return { success: true, data: validatedData };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = (error as z.ZodError).issues.map((issue: any) => `${issue.path.join('.')}: ${issue.message}`);
      return { success: false, errors };
    }
    return { success: false, errors: ['Validation error'] };
  }
};
