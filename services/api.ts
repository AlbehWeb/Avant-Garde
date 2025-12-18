import { ERPEntity, NodeType } from "../types";

// Simulated Database State (In-Memory ERP)
// This represents the raw rows you'd get from a SQL query
let MOCK_DB: ERPEntity[] = [
    // Modules
    { id: 'dash', type: NodeType.MODULE, name: 'Dashboard', status: 'Active' },
    { id: 'fin', type: NodeType.MODULE, name: 'Finance', status: 'Active' },
    
    // Continents
    { id: 'cont-na', type: NodeType.CONTINENT, name: 'North America', description: "Strategic Region: NA", status: 'Active' },
    { id: 'cont-emea', type: NodeType.CONTINENT, name: 'EMEA', description: "Strategic Region: Europe, Middle East, Africa", status: 'Active' },
    
    // Companies
    { id: 'hq', type: NodeType.COMPANY, name: 'Albeh Global', description: "Global Headquarters", status: 'Active' },
    
    // Countries & Hubs
    { id: 'uae', type: NodeType.COUNTRY, name: 'UAE', parent_id: 'cont-emea', description: "Middle East Operations Hub", status: 'Active' },
    { id: 'usa', type: NodeType.COUNTRY, name: 'USA', parent_id: 'cont-na', description: "North America HQ", status: 'Active' },
    { id: 'dubai', type: NodeType.CITY, name: 'Dubai', parent_id: 'uae', description: "City Hub", status: 'Active' },
    
    // Team
    { id: 'p1', type: NodeType.PARTNER, name: 'Alex Exec', parent_id: 'hq', description: "CEO & Founder", status: 'Active' },

    // Projects (Including one in CRISIS for business logic demo)
    { 
        id: 'proj-alpha', 
        type: NodeType.PROJECT, 
        name: 'Project Alpha', 
        parent_id: 'dubai', 
        description: 'AI Infrastructure Upgrade', 
        status: 'Active',
        metadata: { budget: '$2M', sector: 'Tech' }
    },
    { 
        id: 'proj-omega', 
        type: NodeType.PROJECT, 
        name: 'Project Omega', 
        parent_id: 'dubai', 
        description: 'Supply Chain integration', 
        status: 'Crisis', // <--- Business Logic Trigger
        metadata: { budget: '$500k', sector: 'Logistics' }
    }
];

const LATENCY = 600; // ms to simulate network

/**
 * Simulates GET /api/v1/network-graph
 */
export const fetchGraphData = async (): Promise<ERPEntity[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([...MOCK_DB]);
        }, LATENCY);
    });
};

/**
 * Simulates POST /api/v1/entities
 */
export const postNewEntity = async (entity: Omit<ERPEntity, 'id'>): Promise<ERPEntity> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newEntity: ERPEntity = {
                id: `gen-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                ...entity
            };
            MOCK_DB.push(newEntity);
            resolve(newEntity);
        }, LATENCY);
    });
};
