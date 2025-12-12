export interface Blog {
    id: number;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    // Optional fields for UI compatibility
    image?: string;
    summary?: string;
}
