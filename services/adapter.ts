import { ERPEntity, GraphNode, NodeType } from "../types";
import { 
  Briefcase, 
  Users, 
  LayoutDashboard, 
  DollarSign, 
  Globe, 
  MapPin, 
  LandPlot, 
  AlertTriangle 
} from 'lucide-react';

// Configuration for visual mapping
const VISUAL_CONFIG: Record<string, { color: string, ring: string, icon: any }> = {
    [NodeType.MODULE]: { color: 'bg-indigo-500', ring: 'ring-indigo-500', icon: LayoutDashboard },
    [NodeType.COMPANY]: { color: 'bg-purple-600', ring: 'ring-purple-600', icon: Globe },
    [NodeType.CONTINENT]: { color: 'bg-amber-500', ring: 'ring-amber-500', icon: LandPlot },
    [NodeType.COUNTRY]: { color: 'bg-emerald-600', ring: 'ring-emerald-600', icon: MapPin },
    [NodeType.CITY]: { color: 'bg-teal-500', ring: 'ring-teal-500', icon: MapPin },
    [NodeType.PARTNER]: { color: 'bg-blue-600', ring: 'ring-blue-600', icon: Users },
    [NodeType.PROJECT]: { color: 'bg-pink-500', ring: 'ring-pink-500', icon: Briefcase },
};

/**
 * Transforms raw database rows into visual nodes.
 * Applies Business Intelligence logic (e.g., Crisis detection).
 */
export const transformERPtoGraph = (entities: ERPEntity[]): GraphNode[] => {
    return entities.map(entity => {
        const config = VISUAL_CONFIG[entity.type] || VISUAL_CONFIG[NodeType.MODULE];
        
        // --- BUSINESS INTELLIGENCE LOGIC ---
        
        // 1. Crisis Detection
        const isCrisis = entity.status === 'Crisis';
        
        // 2. Visual Overrides based on status
        let finalColor = config.color;
        let finalRing = config.ring;
        let finalIcon = config.icon;

        if (isCrisis) {
            finalColor = 'bg-red-600';
            finalRing = 'ring-red-500';
            finalIcon = AlertTriangle; // Change icon to alert
        } else if (entity.type === NodeType.MODULE && entity.id === 'fin') {
            finalIcon = DollarSign; // Specific override
        }

        // 3. Size Calculation
        let size: 'sm' | 'md' | 'lg' = 'md';
        if (entity.type === NodeType.CONTINENT || entity.type === NodeType.COMPANY) size = 'lg';
        if (entity.type === NodeType.CITY || entity.type === NodeType.PROJECT) size = 'sm';

        return {
            id: entity.id,
            type: entity.type,
            label: entity.name,
            description: entity.description,
            details: entity.metadata,
            parentId: entity.parent_id || undefined,
            icon: finalIcon,
            color: finalColor,
            ringColor: finalRing,
            isPulsing: isCrisis, // UI should animate this
            size: size
        };
    });
};
