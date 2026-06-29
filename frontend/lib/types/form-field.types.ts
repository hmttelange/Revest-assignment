export type FieldType = 'TEXT' | 'LIST' | 'RADIO';

export interface FormFieldConfig {
  id: number;
  name: string;
  fieldType: FieldType;
  minLength?: number;
  maxLength?: number;
  defaultValue?: string;
  required: boolean;
  listOfValues1?: string[];
}

export interface FormSchema {
  data: FormFieldConfig[];
}

export const getFieldKey = (field: FormFieldConfig) => `field_${field.id}`;

export interface SessionPayload {
  userId: string;
  email: string;
  fullName: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  gender?: string | null;
}

export interface OrderItemPayload {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdByUserId: string;
  createdByName: string;
  createdByEmail: string;
  status: string;
  totalAmount: number;
  items: Array<{
    id: string;
    productId: string;
    productName: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
  }>;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stockQuantity: number;
  category?: string | null;
  isActive: boolean;
}
