interface NavItemProps {
    title: string;
    icon: any;
    link?: string;
    dropdown?: boolean;
    subMenu?: NavItemProps[];
    divider?: boolean;
    section?: string; 
    action?: any; 
}

interface Project {
    id: string;
    street_number?: string;
    street_name: string;
    suburb?: string;
    title?: string;
    description: string;
    image_url?: string;
    consent_number?: string;
    status?: string;
    proposed_start_date: Date;
    actual_start_date?: Date;
    proposed_completion_date: Date;
    project_manager?: string;
    materials_supplier?: string;
    estimated_build_duration: number;
    delay_start: number;
    gradient?: string;
    created_on?: Date;
}

interface BathroomQuote {
    id: string;
    address: string;
}

interface LintelProps {
    loadedDimensionRange: {lowerRange: number, upperRange, number};
    
}

interface TableDataProps {
    loadingType: string;
}