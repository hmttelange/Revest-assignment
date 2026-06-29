export interface JwtPayload {
    sub: string;
    email: string;
    fullName: string;
}
export interface UserSnapshot {
    id: string;
    fullName: string;
    email: string;
    isActive: boolean;
}
export interface ProductSnapshot {
    id: string;
    name: string;
    price: number;
    stockQuantity: number;
    isActive: boolean;
    sku?: string;
    description?: string | null;
    category?: string | null;
}
