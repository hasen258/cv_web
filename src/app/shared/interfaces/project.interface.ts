export interface Project {
    id: number;
    name: string;
    description: string;
    startDate: string;
    endDate: string;
    Created_at: string;
    // Optional fields for UI compatibility if backend doesn't provide them yet
    image?: string;
    tags?: string[];
}
