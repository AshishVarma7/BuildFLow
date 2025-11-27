import { UserRole } from "./auth";

// Types
export interface Project {
  id: string;
  name: string;
  clientName: string;
  status: "Leads" | "Planning" | "Construction" | "Completed";
  progress: number;
  startDate: string;
  budget: number;
  spent: number;
  location: string;
  image: string;
}

export interface DailyLog {
  id: string;
  projectId: string;
  date: string;
  weather: "Sunny" | "Cloudy" | "Rainy";
  notes: string;
  progressUpdate: number;
  images: string[];
  author: string;
}

export interface MaterialRequest {
  id: string;
  projectId: string;
  item: string;
  quantity: number;
  unit: string;
  status: "Pending" | "Approved" | "Ordered" | "Delivered";
  requestedBy: string;
  neededBy: string;
}

// Mock Data Store
export const PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Skyline Villa",
    clientName: "John Client",
    status: "Construction",
    progress: 45,
    startDate: "2024-01-15",
    budget: 1500000,
    spent: 650000,
    location: "123 Hillside Ave",
    image: "https://images.unsplash.com/photo-1600596542815-2255c30a5b7f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "p2",
    name: "Riverside Apartments",
    clientName: "Estate Grp",
    status: "Planning",
    progress: 15,
    startDate: "2024-03-01",
    budget: 5000000,
    spent: 200000,
    location: "45 River Rd",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "p3",
    name: "Sunset Commercial",
    clientName: "Tech Corp",
    status: "Leads",
    progress: 0,
    startDate: "TBD",
    budget: 0,
    spent: 0,
    location: "88 Sunset Blvd",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
  },
];

export const DAILY_LOGS: DailyLog[] = [
  {
    id: "l1",
    projectId: "p1",
    date: "2024-05-20",
    weather: "Sunny",
    notes: "Completed foundation work for the guest house. Started framing for the main hall.",
    progressUpdate: 45,
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=400"
    ],
    author: "Sam Site"
  },
  {
    id: "l2",
    projectId: "p1",
    date: "2024-05-19",
    weather: "Cloudy",
    notes: "Material delivery delayed. Worked on site cleanup and safety checks.",
    progressUpdate: 44,
    images: [],
    author: "Sam Site"
  }
];

export const MATERIAL_REQUESTS: MaterialRequest[] = [
  {
    id: "mr1",
    projectId: "p1",
    item: "Cement Bags",
    quantity: 50,
    unit: "bags",
    status: "Pending",
    requestedBy: "Sam Site",
    neededBy: "2024-05-25"
  },
  {
    id: "mr2",
    projectId: "p1",
    item: "Steel Rods (12mm)",
    quantity: 200,
    unit: "kg",
    status: "Approved",
    requestedBy: "Sam Site",
    neededBy: "2024-05-28"
  },
    {
    id: "mr3",
    projectId: "p2",
    item: "Bricks",
    quantity: 5000,
    unit: "pcs",
    status: "Ordered",
    requestedBy: "Sam Site",
    neededBy: "2024-06-01"
  }
];

export const NOTIFICATIONS = [
  { id: 1, title: "Phase 1 Completed", time: "2h ago", unread: true },
  { id: 2, title: "New Bill Uploaded", time: "5h ago", unread: true },
  { id: 3, title: "Material Request Approved", time: "1d ago", unread: false },
];

export function getDashboardStats(role: UserRole) {
  // Mock logic to return relevant stats per role
  switch (role) {
    case 'client':
      return [
        { label: "Project Progress", value: "45%", icon: "Activity" },
        { label: "Next Payment", value: "$15k", icon: "DollarSign" },
        { label: "Pending Approvals", value: "2", icon: "Clock" },
      ];
    case 'project_coordinator':
      return [
        { label: "Active Projects", value: "3", icon: "Briefcase" },
        { label: "Pending Material Req", value: "5", icon: "Package" },
        { label: "Delayed Items", value: "2", icon: "AlertTriangle" },
      ];
    case 'site_engineer':
        return [
          { label: "Today's Tasks", value: "8", icon: "CheckSquare" },
          { label: "Workers Present", value: "24", icon: "Users" },
          { label: "Material Issues", value: "1", icon: "AlertCircle" },
        ];
    default:
      return [
        { label: "Total Projects", value: "12", icon: "Folder" },
        { label: "Team Members", value: "24", icon: "Users" },
        { label: "Revenue", value: "$1.2M", icon: "TrendingUp" },
      ];
  }
}
