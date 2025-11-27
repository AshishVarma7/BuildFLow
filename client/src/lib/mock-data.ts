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
  status: "Pending" | "Approved" | "Rejected" | "Ordered" | "Delivered";
  requestedBy: string;
  neededBy: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: "New" | "Contacted" | "Meeting Scheduled" | "Converted" | "Lost";
  budget: string;
  notes: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  activeOrders: number;
}

export interface Invoice {
  id: string;
  vendorName: string;
  amount: number;
  date: string;
  status: "Pending" | "Paid" | "Overdue";
  projectId: string;
}

export interface AttendanceRecord {
  id: string;
  name: string;
  role: string;
  status: "Present" | "Absent" | "Late";
  checkIn: string;
  checkOut?: string;
}

// Mock Data Store
export const PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Skyline Villa",
    clientName: "Client Account",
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
    clientName: "Estate Group",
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
    author: "Site Engineer"
  },
  {
    id: "l2",
    projectId: "p1",
    date: "2024-05-19",
    weather: "Cloudy",
    notes: "Material delivery delayed. Worked on site cleanup and safety checks.",
    progressUpdate: 44,
    images: [],
    author: "Site Engineer"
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
    requestedBy: "Site Engineer",
    neededBy: "2024-05-25"
  },
  {
    id: "mr2",
    projectId: "p1",
    item: "Steel Rods (12mm)",
    quantity: 200,
    unit: "kg",
    status: "Approved",
    requestedBy: "Site Engineer",
    neededBy: "2024-05-28"
  },
    {
    id: "mr3",
    projectId: "p2",
    item: "Bricks",
    quantity: 5000,
    unit: "pcs",
    status: "Ordered",
    requestedBy: "Site Engineer",
    neededBy: "2024-06-01"
  }
];

export const NOTIFICATIONS = [
  { id: 1, title: "Phase 1 Completed", time: "2h ago", unread: true },
  { id: 2, title: "New Bill Uploaded", time: "5h ago", unread: true },
  { id: 3, title: "Material Request Approved", time: "1d ago", unread: false },
];

export const LEADS: Lead[] = [
  { id: "lead1", name: "Mr. Sharma", email: "sharma@test.com", phone: "+91 9876543210", status: "New", budget: "2Cr", notes: "Looking for a duplex villa" },
  { id: "lead2", name: "Green Valley School", email: "admin@gvs.edu", phone: "+91 9876543211", status: "Meeting Scheduled", budget: "5Cr", notes: "Extension of school building" },
  { id: "lead3", name: "Dr. Verma", email: "verma@clinic.com", phone: "+91 9876543212", status: "Contacted", budget: "1.5Cr", notes: "Commercial complex renovation" },
];

export const VENDORS: Vendor[] = [
  { id: "v1", name: "BuildMat Supplies", category: "Raw Materials", rating: 4.5, activeOrders: 2 },
  { id: "v2", name: "Steel Works Ltd", category: "Steel & Iron", rating: 4.8, activeOrders: 1 },
  { id: "v3", name: "City Electricals", category: "Electrical", rating: 4.2, activeOrders: 0 },
];

export const INVOICES: Invoice[] = [
  { id: "inv1", vendorName: "BuildMat Supplies", amount: 45000, date: "2024-05-20", status: "Pending", projectId: "p1" },
  { id: "inv2", vendorName: "Steel Works Ltd", amount: 120000, date: "2024-05-15", status: "Paid", projectId: "p1" },
];

export const ATTENDANCE: AttendanceRecord[] = [
  { id: "w1", name: "John Smith", role: "Foreman", status: "Present", checkIn: "08:00 AM" },
  { id: "w2", name: "David Lee", role: "Mason", status: "Present", checkIn: "08:15 AM" },
  { id: "w3", name: "Mike Johnson", role: "Laborer", status: "Absent", checkIn: "--" },
  { id: "w4", name: "Sarah Connor", role: "Safety Officer", status: "Present", checkIn: "08:30 AM" },
];

export function getDashboardStats(role: UserRole) {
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
    case 'sales_manager':
    case 'sales_person':
        return [
          { label: "New Leads", value: "12", icon: "Users" },
          { label: "Follow-ups Today", value: "4", icon: "Phone" },
          { label: "Conversion Rate", value: "18%", icon: "TrendingUp" },
        ];
    case 'architect':
      return [
        { label: "Pending Designs", value: "3", icon: "FileText" },
        { label: "Revisions", value: "1", icon: "Activity" },
        { label: "Approved", value: "12", icon: "CheckSquare" },
      ];
    case 'structural_engineer':
      return [
        { label: "Site Reports", value: "5", icon: "FileText" },
        { label: "Pending Analysis", value: "2", icon: "Activity" },
        { label: "Safety Audits", value: "8", icon: "CheckSquare" },
      ];
    case 'accountant':
      return [
        { label: "Pending Invoices", value: "4", icon: "FileText" },
        { label: "Total Expenses", value: "$850k", icon: "DollarSign" },
        { label: "Budget Variance", value: "+2%", icon: "Activity" },
      ];
    case 'admin':
      return [
        { label: "Total Projects", value: "12", icon: "Folder" },
        { label: "Total Revenue", value: "$25M", icon: "DollarSign" },
        { label: "Active Users", value: "45", icon: "Users" },
      ];
    default:
      return [
        { label: "Total Projects", value: "12", icon: "Folder" },
        { label: "Team Members", value: "24", icon: "Users" },
        { label: "Revenue", value: "$1.2M", icon: "TrendingUp" },
      ];
  }
}
