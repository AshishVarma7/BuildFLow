import { useAuth, MOCK_USERS, UserRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { HardHat, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const { login, isLoading } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("client");
  const [isSignup, setIsSignup] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-background">
      {/* Left Side - Hero Image */}
      <div className="hidden lg:flex w-full lg:w-1/2 bg-sidebar-primary relative items-center justify-center overflow-hidden">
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
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-background min-h-screen lg:min-h-auto">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-card/50 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-6 px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <CardTitle className="text-xl sm:text-2xl font-heading tracking-wide text-primary">
                {isSignup ? "Create Account" : "Welcome Back"}
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-xs text-primary whitespace-nowrap"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? "Already have an account?" : "Need an account?"}
              </Button>
            </div>
            <CardDescription className="text-sm">
              {isSignup 
                ? "Join the platform to manage your construction projects." 
                : "Enter your credentials to access the construction portal."}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <form onSubmit={handleLogin} className="space-y-4 sm:space-y-6">
              
              {isSignup && (
                 <div className="space-y-2">
                   <Label className="text-sm">Full Name</Label>
                   <Input placeholder="John Doe" className="h-10 sm:h-12 text-base" />
                 </div>
              )}

              <div className="space-y-2">
                <Label className="text-sm">Select Role (Demo Mode)</Label>
                <Select 
                  value={selectedRole} 
                  onValueChange={(val) => setSelectedRole(val as UserRole)}
                >
                  <SelectTrigger className="h-10 sm:h-12 border-input bg-background text-base">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(MOCK_USERS).map((user) => (
                      <SelectItem key={user.role} value={user.role}>
                        <span className="font-medium text-sm">{user.name}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Email Address</Label>
                <Input type="email" placeholder="name@company.com" defaultValue={MOCK_USERS[selectedRole].email} className="h-10 sm:h-12 text-base" />
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Password</Label>
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  className="h-10 sm:h-12 text-base"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-10 sm:h-12 text-sm sm:text-base font-medium bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 mt-2"
                disabled={isLoading}
                data-testid="button-signin-submit"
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
