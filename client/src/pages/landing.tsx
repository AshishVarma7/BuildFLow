import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { HardHat, Zap, Users, TrendingUp, ArrowRight, Building2, BarChart3, Shield, Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const [, setLocation] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex justify-between items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center text-white flex-shrink-0">
              <HardHat size={20} />
            </div>
            <h1 className="font-heading text-lg sm:text-2xl font-bold text-primary truncate">BUILDFLOW</h1>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Button variant="outline" onClick={() => setLocation("/login")} data-testid="button-signin" size="sm" className="text-xs sm:text-sm h-9 sm:h-10">
              Sign In
            </Button>
            <Button className="bg-primary hover:bg-primary/90" onClick={() => setLocation("/login")} data-testid="button-get-started" size="sm" className="text-xs sm:text-sm h-9 sm:h-10">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <motion.div 
          className="max-w-4xl mx-auto px-4 sm:px-6 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary font-medium rounded-full text-xs sm:text-sm">
              ✨ Smart Construction Management Platform
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-3xl sm:text-5xl md:text-7xl font-heading font-bold text-foreground mb-4 sm:mb-6 leading-tight"
          >
            Build Smarter,<br />
            <span className="text-primary">Deliver Faster</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed"
          >
            Real-time project tracking, seamless vendor coordination, and transparent client updates. 
            Everything your construction business needs in one unified platform.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12"
          >
            <Button className="bg-primary hover:bg-primary/90 text-sm sm:text-base font-semibold h-10 sm:h-12" onClick={() => setLocation("/login")} data-testid="button-start-trial">
              Start Free Trial <ArrowRight size={16} className="ml-2 hidden sm:inline" />
            </Button>
            <Button variant="outline" className="text-sm sm:text-base font-semibold h-10 sm:h-12" onClick={() => setLocation("/login")} data-testid="button-watch-demo">
              Watch Demo
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
              alt="Platform preview"
              className="rounded-xl shadow-2xl border border-border/50"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-10 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-4xl font-heading font-bold text-foreground mb-2 sm:mb-4">Powerful Features</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">Everything you need to manage construction projects efficiently</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                icon: Building2,
                title: "Project Management",
                desc: "Track progress, budgets, and timelines for all your projects"
              },
              {
                icon: BarChart3,
                title: "Cost Analytics",
                desc: "Monitor expenses and material rates with real-time dashboards"
              },
              {
                icon: Users,
                title: "Team Coordination",
                desc: "Collaborate seamlessly across roles with role-based access"
              },
              {
                icon: Truck,
                title: "Vendor Management",
                desc: "Streamlined procurement and vendor coordination workflow"
              },
              {
                icon: TrendingUp,
                title: "Performance Tracking",
                desc: "BOQ tracking and material consumption analysis"
              },
              {
                icon: Shield,
                title: "Secure Access",
                desc: "Enterprise-grade security with role-based permissions"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="p-4 sm:p-6 bg-card rounded-xl border border-border/50 hover:border-primary/50 transition-all hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <feature.icon className="w-10 sm:w-12 h-10 sm:h-12 text-primary mb-3 sm:mb-4" />
                <h3 className="font-heading text-base sm:text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm sm:text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-10 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-4xl font-heading font-bold text-foreground mb-2 sm:mb-4">Tailored for Every Role</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">Specialized interfaces for 9 different stakeholders</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              { name: "Client", desc: "Monitor your project with real-time updates" },
              { name: "Site Engineer", desc: "Manage daily logs and attendance tracking" },
              { name: "Project Coordinator", desc: "Oversee procurement and material requests" },
              { name: "Architect", desc: "Design studio with revision management" },
              { name: "Accountant", desc: "Financial oversight and invoice management" },
              { name: "Admin", desc: "System-wide monitoring and control" }
            ].map((role, i) => (
              <motion.div
                key={i}
                className="p-3 sm:p-4 bg-card rounded-lg border border-border/50 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="text-xs sm:text-sm font-bold text-primary mb-1">{role.name}</div>
                <p className="text-xs text-muted-foreground leading-tight">{role.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-sidebar text-sidebar-foreground">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl font-heading font-bold mb-4 sm:mb-6">Ready to Transform Your Construction Management?</h2>
          <p className="text-base sm:text-lg opacity-80 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Join thousands of construction professionals already using BUILDFLOW to deliver projects on time and within budget.
          </p>
          <Button className="bg-white text-sidebar-primary hover:bg-gray-100 text-sm sm:text-base font-semibold h-10 sm:h-12" onClick={() => setLocation("/login")} data-testid="button-cta-trial">
            Start Your Free Trial <ArrowRight size={16} className="ml-2 hidden sm:inline" />
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 px-4 sm:px-6 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
                  <HardHat size={18} />
                </div>
                <h3 className="font-heading font-bold">BUILDFLOW</h3>
              </div>
              <p className="text-sm text-muted-foreground">Smart construction management for modern builders.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-foreground">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Features</a></li>
                <li><a href="#" className="hover:text-primary">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Privacy</a></li>
                <li><a href="#" className="hover:text-primary">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/30 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 BUILDFLOW. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
