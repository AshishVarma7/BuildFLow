import { useAuth, MOCK_USERS, UserRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { HardHat, ArrowRight, CheckCircle2, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

export default function Login() {
  const { login, isLoading } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("client");
  const [isSignup, setIsSignup] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
  };

  return (
    <div className="min-h-screen w-full flex">
      {/* Left Side - Hero Image */}
      <div className="hidden lg:flex w-1/2 bg-sidebar-primary relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-sidebar-primary/90 to-black/50"></div>
        
        <div className="relative z-10 max-w-lg px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white text-sidebar-primary rounded-lg flex items-center justify-center">
                <HardHat size={28} />
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-wider">BUILDFLOW</h1>
            </div>
            <h2 className="text-3xl font-light mb-6 leading-tight">
              Constructing the future,<br /> 
              <span className="font-bold text-accent">one phase at a time.</span>
            </h2>
            <div className="space-y-4">
              {[
                "Real-time progress tracking",
                "Seamless vendor management",
                "Transparent client updates"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-accent" size={20} />
                  <span className="text-lg opacity-90">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <Card className="w-full max-w-md shadow-xl border-0 bg-card/50 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-6">
            <div className="flex justify-between items-center">
              <CardTitle className="text-2xl font-heading tracking-wide">
                {isSignup ? "Create Account" : "Welcome Back"}
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-xs text-primary"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? "Already have an account?" : "Need an account?"}
              </Button>
            </div>
            <CardDescription>
              {isSignup 
                ? "Join the platform to manage your construction projects." 
                : "Enter your credentials to access the construction portal."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              
              {isSignup && (
                 <div className="space-y-2">
                   <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                   <Input placeholder="John Doe" />
                 </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Select Role (Demo Mode)</label>
                <Select 
                  value={selectedRole} 
                  onValueChange={(val) => setSelectedRole(val as UserRole)}
                >
                  <SelectTrigger className="h-12 border-input bg-background">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(MOCK_USERS).map((user) => (
                      <SelectItem key={user.role} value={user.role}>
                        <span className="font-medium">{user.name}</span>
                        <span className="ml-2 text-xs text-muted-foreground">({user.role})</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Password</label>
                <input 
                  type="password" 
                  className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="••••••••"
                  disabled
                />
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Password disabled for demo</p>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? "Authenticating..." : (
                  <span className="flex items-center gap-2">
                    {isSignup ? "Sign Up" : "Sign In"} <ArrowRight size={16} />
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
