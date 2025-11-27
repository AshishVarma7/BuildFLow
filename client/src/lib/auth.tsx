import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useLocation } from "wouter";

export type UserRole = 
  | "client" 
  | "sales_person" 
  | "sales_manager" 
  | "architect" 
  | "structural_engineer" 
  | "project_coordinator" 
  | "site_engineer" 
  | "vendor" 
  | "accountant" 
  | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Mock users with clean names
export const MOCK_USERS: Record<UserRole, User> = {
  client: { id: "1", name: "Client Account", email: "client@buildflow.com", role: "client" },
  sales_person: { id: "2", name: "Sales Representative", email: "sales@buildflow.com", role: "sales_person" },
  sales_manager: { id: "3", name: "Sales Manager", email: "manager@buildflow.com", role: "sales_manager" },
  architect: { id: "4", name: "Architect", email: "architect@buildflow.com", role: "architect" },
  structural_engineer: { id: "5", name: "Structural Engineer", email: "structural@buildflow.com", role: "structural_engineer" },
  project_coordinator: { id: "6", name: "Project Coordinator", email: "coordinator@buildflow.com", role: "project_coordinator" },
  site_engineer: { id: "7", name: "Site Engineer", email: "site@buildflow.com", role: "site_engineer" },
  vendor: { id: "8", name: "Vendor Partner", email: "vendor@buildflow.com", role: "vendor" },
  accountant: { id: "9", name: "Accountant", email: "finance@buildflow.com", role: "accountant" },
  admin: { id: "10", name: "Administrator", email: "admin@buildflow.com", role: "admin" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Simulate session check
    const storedRole = localStorage.getItem("mock_auth_role") as UserRole | null;
    if (storedRole && MOCK_USERS[storedRole]) {
      setUser(MOCK_USERS[storedRole]);
    }
    setIsLoading(false);
  }, []);

  const login = (role: UserRole) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockUser = MOCK_USERS[role];
      setUser(mockUser);
      localStorage.setItem("mock_auth_role", role);
      setIsLoading(false);
      
      // Role-based redirect
      const redirectMap: Record<UserRole, string> = {
        site_engineer: "/daily-logs",
        project_coordinator: "/dashboard",
        client: "/dashboard",
        sales_person: "/dashboard",
        sales_manager: "/dashboard",
        architect: "/dashboard",
        structural_engineer: "/dashboard",
        vendor: "/dashboard",
        accountant: "/dashboard",
        admin: "/dashboard",
      };
      
      setLocation(redirectMap[role]);
    }, 500);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("mock_auth_role");
    setLocation("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
