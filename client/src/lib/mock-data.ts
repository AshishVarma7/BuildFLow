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

export interface BOQItem {
  id: string;
  projectId: string;
  category: "Civil" | "Electrical" | "Plumbing" | "Finishing";
  item: string;
  unit: string;
  estimatedQty: number;
  estimatedRate: number;
  currentRate: number; // Tracks market price fluctuation
  usedQty: number;
}

// Mock Data Store
export const PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Krishna Villa",
    clientName: "Rajesh Kumar",
    status: "Construction",
    progress: 45,
    startDate: "2024-01-15",
    budget: 15000000, // ₹1.5 Cr
    spent: 6500000,   // ₹65 L
    location: "Plot 45, Jubilee Hills, Hyderabad",
    image: "https://images.unsplash.com/photo-1600596542815-2255c30a5b7f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "p2",
    name: "Ganga Apartments",
    clientName: "Mehta Builders",
    status: "Planning",
    progress: 15,
    startDate: "2024-03-01",
    budget: 50000000, // ₹5 Cr
    spent: 2000000,   // ₹20 L
    location: "Sector 21, Gurgaon",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "p3",
    name: "Sunrise Tech Park",
    clientName: "Innovate India",
    status: "Leads",
    progress: 0,
    startDate: "TBD",
    budget: 0,
    spent: 0,
    location: "Whitefield, Bangalore",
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
    author: "Suresh Reddy"
  },
  {
    id: "l2",
    projectId: "p1",
    date: "2024-05-19",
    weather: "Cloudy",
    notes: "Material delivery delayed. Worked on site cleanup and safety checks.",
    progressUpdate: 44,
    images: [],
    author: "Suresh Reddy"
  }
];

export const MATERIAL_REQUESTS: MaterialRequest[] = [
  {
    id: "mr1",
    projectId: "p1",
    item: "Cement (Ultratech)",
    quantity: 50,
    unit: "bags",
    status: "Pending",
    requestedBy: "Suresh Reddy",
    neededBy: "2024-05-25"
  },
  {
    id: "mr2",
    projectId: "p1",
    item: "Steel TMT Bars (12mm)",
    quantity: 200,
    unit: "kg",
    status: "Approved",
    requestedBy: "Suresh Reddy",
    neededBy: "2024-05-28"
  },
    {
    id: "mr3",
    projectId: "p2",
    item: "Red Bricks",
    quantity: 5000,
    unit: "pcs",
    status: "Ordered",
    requestedBy: "Amit Singh",
    neededBy: "2024-06-01"
  }
];

export const NOTIFICATIONS = [
  { id: 1, title: "Phase 1 Completed", time: "2h ago", unread: true },
  { id: 2, title: "New Bill Uploaded", time: "5h ago", unread: true },
  { id: 3, title: "Material Request Approved", time: "1d ago", unread: false },
];

export const LEADS: Lead[] = [
  { id: "lead1", name: "Mr. Sharma", email: "sharma@gmail.com", phone: "+91 9876543210", status: "New", budget: "₹2 Cr", notes: "Looking for a duplex villa in Pune" },
  { id: "lead2", name: "Green Valley School", email: "admin@gvs.edu.in", phone: "+91 9876543211", status: "Meeting Scheduled", budget: "₹5 Cr", notes: "Extension of school building" },
  { id: "lead3", name: "Dr. Verma", email: "verma@clinic.com", phone: "+91 9876543212", status: "Contacted", budget: "₹1.5 Cr", notes: "Commercial complex renovation" },
];

export const VENDORS: Vendor[] = [
  { id: "v1", name: "BuildMat Supplies", category: "Raw Materials", rating: 4.5, activeOrders: 2 },
  { id: "v2", name: "Tata Steel Distributors", category: "Steel & Iron", rating: 4.8, activeOrders: 1 },
  { id: "v3", name: "City Electricals", category: "Electrical", rating: 4.2, activeOrders: 0 },
];

export const INVOICES: Invoice[] = [
  { id: "inv1", vendorName: "BuildMat Supplies", amount: 45000, date: "2024-05-20", status: "Pending", projectId: "p1" },
  { id: "inv2", vendorName: "Tata Steel Distributors", amount: 120000, date: "2024-05-15", status: "Paid", projectId: "p1" },
];

export const ATTENDANCE: AttendanceRecord[] = [
  { id: "w1", name: "Ramesh Yadav", role: "Foreman", status: "Present", checkIn: "08:00 AM" },
  { id: "w2", name: "David D'Souza", role: "Mason", status: "Present", checkIn: "08:15 AM" },
  { id: "w3", name: "Mahesh Babu", role: "Laborer", status: "Absent", checkIn: "--" },
  { id: "w4", name: "Priya Singh", role: "Safety Officer", status: "Present", checkIn: "08:30 AM" },
];

export const BOQ_DATA: BOQItem[] = [
  { id: "b1", projectId: "p1", category: "Civil", item: "Cement (OPC 53)", unit: "Bags", estimatedQty: 1000, estimatedRate: 380, currentRate: 410, usedQty: 450 },
  { id: "b2", projectId: "p1", category: "Civil", item: "Steel TMT Fe550", unit: "MT", estimatedQty: 25, estimatedRate: 65000, currentRate: 62000, usedQty: 12 },
  { id: "b3", projectId: "p1", category: "Civil", item: "Red Bricks", unit: "Nos", estimatedQty: 50000, estimatedRate: 8, currentRate: 9, usedQty: 22000 },
  { id: "b4", projectId: "p1", category: "Plumbing", item: "PVC Pipes 4inch", unit: "Ft", estimatedQty: 500, estimatedRate: 120, currentRate: 125, usedQty: 100 },
  { id: "b5", projectId: "p1", category: "Electrical", item: "Copper Wire 2.5sqmm", unit: "Bundles", estimatedQty: 50, estimatedRate: 2500, currentRate: 2600, usedQty: 0 },
];

export function getDashboardStats(role: UserRole) {
  switch (role) {
    case 'client':
      return [
        { label: "Project Progress", value: "45%", icon: "Activity" },
        { label: "Next Payment", value: "₹15 L", icon: "DollarSign" },
        { label: "Pending Approvals", value: "2", icon: "Clock" },
      ];
    case 'project_coordinator':
      return [
        { label: "Active Projects", value: "3", icon: "Briefcase" },
        { label: "Pending Procurement", value: "5", icon: "Package" },
        { label: "Cost Variance", value: "+4.2%", icon: "AlertTriangle" },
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
        { label: "Total Expenses", value: "₹85 L", icon: "DollarSign" },
        { label: "Budget Variance", value: "+2%", icon: "Activity" },
      ];
    case 'admin':
      return [
        { label: "Total Projects", value: "12", icon: "Folder" },
        { label: "Total Revenue", value: "₹25 Cr", icon: "DollarSign" },
        { label: "Active Users", value: "45", icon: "Users" },
      ];
    default:
      return [
        { label: "Total Projects", value: "12", icon: "Folder" },
        { label: "Team Members", value: "24", icon: "Users" },
        { label: "Revenue", value: "₹1.2 Cr", icon: "TrendingUp" },
      ];
  }
}
