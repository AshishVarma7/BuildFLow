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

// Mock users for the demo
export const MOCK_USERS: Record<UserRole, User> = {
  client: { id: "1", name: "John Client", email: "client@example.com", role: "client" },
  sales_person: { id: "2", name: "Sarah Sales", email: "sales@example.com", role: "sales_person" },
  sales_manager: { id: "3", name: "Mike Manager", email: "manager@example.com", role: "sales_manager" },
  architect: { id: "4", name: "Alice Architect", email: "architect@example.com", role: "architect" },
  structural_engineer: { id: "5", name: "Steve Structure", email: "structural@example.com", role: "structural_engineer" },
  project_coordinator: { id: "6", name: "Paul Coordinator", email: "pc@example.com", role: "project_coordinator" },
  site_engineer: { id: "7", name: "Sam Site", email: "site@example.com", role: "site_engineer" },
  vendor: { id: "8", name: "Victor Vendor", email: "vendor@example.com", role: "vendor" },
  accountant: { id: "9", name: "Anna Accountant", email: "accountant@example.com", role: "accountant" },
  admin: { id: "10", name: "Admin User", email: "admin@example.com", role: "admin" },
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
      setLocation("/dashboard");
    }, 500);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("mock_auth_role");
    setLocation("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
