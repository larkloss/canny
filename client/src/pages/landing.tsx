import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEmailSubscriberSchema, type InsertEmailSubscriber } from "@shared/schema";
import { 
  Target, 
  MessageCircle, 
  TrendingUp, 
  Search, 
  Brain, 
  Zap, 
  BarChart3, 
  Check, 
  X, 
  AlertTriangle,
  Sparkles,
  LineChart,
  Users,
  Globe,
  ArrowRight,
  Menu,
  Moon,
  Sun,
  ChevronRight,
  Loader2
} from "lucide-react";
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <a href="#" className="flex items-center gap-2" data-testid="link-logo">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">Canny</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</a>
            <a href="#use-cases" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-use-cases">Use Cases</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-testimonials">Testimonials</a>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={() => setIsDark(!isDark)}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button className="hidden sm:flex" data-testid="button-get-started">
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              size="icon" 
              variant="ghost" 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#use-cases" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Use Cases</a>
              <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
              <Button className="w-full sm:hidden" data-testid="button-get-started-mobile">
                Get Started Free
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function FloatingPill({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm border border-border shadow-lg px-3 py-1.5 text-sm font-medium">
        {children}
      </Badge>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="hidden lg:block">
          <FloatingPill className="top-20 left-10 animate-pulse">
            <Target className="w-4 h-4 inline mr-2 text-primary" />
            Personalized Insights
          </FloatingPill>
          <FloatingPill className="top-40 right-16 animate-pulse" style={{ animationDelay: "0.5s" }}>
            <MessageCircle className="w-4 h-4 inline mr-2 text-primary" />
            Conversational AI
          </FloatingPill>
          <FloatingPill className="bottom-40 left-20 animate-pulse" style={{ animationDelay: "1s" }}>
            <TrendingUp className="w-4 h-4 inline mr-2 text-accent" />
            Multi-Market Support
          </FloatingPill>
          <FloatingPill className="bottom-32 right-24 animate-pulse" style={{ animationDelay: "1.5s" }}>
            <Search className="w-4 h-4 inline mr-2 text-primary" />
            Knowledge Mining
          </FloatingPill>
        </div>

        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-6 px-4 py-1.5" data-testid="badge-tagline">
            Turn What You Know Into What You Earn
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            Your{" "}
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              AI-Powered
            </span>
            <br />
            Prediction Market Edge
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover which prediction markets match your unique knowledge. Chat with Canny to uncover hidden alpha from your career, hobbies, and life experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-lg px-8 py-6" data-testid="button-hero-cta">
              Start Finding Your Edge — Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" data-testid="button-hero-demo">
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Check className="w-4 h-4 text-primary" />
            <span>No credit card required</span>
            <span className="mx-2">•</span>
            <Check className="w-4 h-4 text-primary" />
            <span>Works with your existing accounts</span>
          </div>
        </div>

        <div className="mt-16 lg:mt-24 relative">
          <div className="relative mx-auto max-w-4xl">
            <div className="bg-gradient-to-b from-card to-card/50 rounded-2xl border border-border shadow-2xl overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b border-border flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/60" />
                <div className="w-3 h-3 rounded-full bg-chart-3/60" />
                <span className="ml-4 text-sm text-muted-foreground">Canny AI Assistant</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted rounded-2xl rounded-tl-none px-4 py-3 max-w-md">
                    <p className="text-sm">I see you work in healthcare tech. Have you considered markets around FDA approval timelines? Your insider knowledge could be valuable here.</p>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none px-4 py-3 max-w-md">
                    <p className="text-sm">That's interesting! I actually follow biotech news closely. What specific markets are you seeing?</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <div className="bg-muted rounded-2xl rounded-tl-none px-4 py-3 max-w-md">
                      <p className="text-sm mb-3">Based on your profile, here are 3 markets where you have an edge:</p>
                    </div>
                    <div className="flex flex-wrap gap-2 ml-0">
                      <Badge className="bg-chart-3/20 text-chart-3 border-chart-3/30">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        FDA Drug X Approval +82%
                      </Badge>
                      <Badge className="bg-accent/20 text-accent-foreground border-accent/30">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Biotech M&A Q1 +67%
                      </Badge>
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Health Policy Vote +54%
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoBar() {
  const platforms = [
    { name: "Polymarket", logo: "P" },
    { name: "Kalshi", logo: "K" },
    { name: "Metaculus", logo: "M" },
    { name: "PredictIt", logo: "PI" },
  ];

  return (
    <section className="py-16 border-y border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Works with leading prediction markets
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {platforms.map((platform) => (
            <div 
              key={platform.name}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors grayscale hover:grayscale-0"
              data-testid={`logo-${platform.name.toLowerCase()}`}
            >
              <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center font-bold text-lg">
                {platform.logo}
              </div>
              <span className="font-medium hidden sm:block">{platform.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Chat",
      description: "Tell Canny about your expertise, interests, and what you follow closely. Our AI asks smart questions to uncover valuable knowledge you didn't know you had.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      number: "02",
      icon: Search,
      title: "Discover",
      description: "AI analyzes thousands of markets across Polymarket, Kalshi, and more to find where your unique knowledge gives you an information advantage.",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Profit",
      description: "Get personalized market recommendations with confidence scores, reasoning, and the exact edge your background provides.",
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">How It Works</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            From Knowledge to{" "}
            <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">Profit</span>
            {" "}in 3 Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Canny transforms your everyday expertise into actionable prediction market opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary via-accent to-chart-3 -translate-y-1/2" />
          
          {steps.map((step, index) => (
            <Card key={index} className="relative p-8 text-center hover:-translate-y-1 transition-transform duration-300" data-testid={`card-step-${index + 1}`}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className={`w-8 h-8 rounded-full ${step.bgColor} ${step.color} flex items-center justify-center font-bold text-sm border-4 border-background`}>
                  {step.number}
                </div>
              </div>
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${step.bgColor} flex items-center justify-center`}>
                <step.icon className={`w-8 h-8 ${step.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureShowcase() {
  const features = [
    {
      id: "knowledge",
      label: "Knowledge Mining",
      icon: Brain,
      title: "Surface Your Hidden Expertise",
      description: "Canny asks smart questions to uncover valuable expertise you didn't know you had. From your career experiences to your niche hobbies, we help you discover the knowledge that gives you an edge.",
      points: [
        "Conversational AI that learns your background",
        "Identifies non-obvious expertise areas",
        "Connects your knowledge to market opportunities",
      ],
    },
    {
      id: "matching",
      label: "Market Matching",
      icon: Zap,
      title: "Real-Time Market Scanning",
      description: "Our AI continuously scans thousands of prediction markets across Polymarket, Kalshi, Metaculus, and more to find opportunities that match your unique knowledge profile.",
      points: [
        "Real-time data from multiple platforms",
        "Smart filtering based on your expertise",
        "New opportunity alerts as they appear",
      ],
    },
    {
      id: "edge",
      label: "Edge Analysis",
      icon: BarChart3,
      title: "Understand Your Advantage",
      description: "See exactly why your background gives you an information advantage. Canny explains the reasoning behind each recommendation so you can make informed decisions.",
      points: [
        "Confidence scores for each market",
        "Clear reasoning and edge explanation",
        "Historical accuracy tracking",
      ],
    },
    {
      id: "tracking",
      label: "Portfolio Tracking",
      icon: LineChart,
      title: "Monitor & Learn",
      description: "Track your predictions across all platforms in one place. Learn from outcomes to continuously improve your prediction skills and identify new areas of expertise.",
      points: [
        "Unified dashboard for all markets",
        "Performance analytics and insights",
        "Learn from wins and losses",
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState("knowledge");
  const activeFeature = features.find((f) => f.id === activeTab);

  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Features</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Win</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful tools designed to turn your unique knowledge into prediction market success.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent mb-12 h-auto">
            {features.map((feature) => (
              <TabsTrigger 
                key={feature.id}
                value={feature.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 rounded-full"
                data-testid={`tab-${feature.id}`}
              >
                <feature.icon className="w-4 h-4 mr-2" />
                {feature.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {features.map((feature) => (
            <TabsContent key={feature.id} value={feature.id} className="mt-0">
              <Card className="p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground mb-6 text-lg leading-relaxed">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.points.map((point, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="mt-8" data-testid={`button-learn-more-${feature.id}`}>
                      Learn More
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                  <div className="relative">
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border flex items-center justify-center">
                      <feature.icon className="w-32 h-32 text-primary/20" />
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

function ComparisonTable() {
  const features = [
    { name: "Personalized market discovery", canny: true, manual: false, generic: false },
    { name: "Real-time market data", canny: true, manual: "partial", generic: false },
    { name: "Knowledge-to-edge mapping", canny: true, manual: false, generic: false },
    { name: "Multi-platform support", canny: true, manual: "partial", generic: false },
    { name: "Conversational interface", canny: true, manual: false, generic: true },
    { name: "Confidence scoring", canny: true, manual: false, generic: false },
    { name: "Portfolio tracking", canny: true, manual: "partial", generic: false },
  ];

  const renderIcon = (value: boolean | string) => {
    if (value === true) return <Check className="w-5 h-5 text-chart-3" />;
    if (value === "partial") return <AlertTriangle className="w-5 h-5 text-accent" />;
    return <X className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Comparison</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Canny</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how Canny compares to other approaches for prediction market research.
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="font-medium text-muted-foreground">Feature</div>
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">Canny</span>
                </div>
              </div>
              <div className="text-center font-medium text-muted-foreground">Manual Research</div>
              <div className="text-center font-medium text-muted-foreground">Generic ChatGPT</div>
            </div>

            {features.map((feature, index) => (
              <Card 
                key={index} 
                className={`grid grid-cols-4 gap-4 p-4 mb-2 items-center ${index % 2 === 0 ? "bg-muted/30" : ""}`}
                data-testid={`comparison-row-${index}`}
              >
                <div className="font-medium">{feature.name}</div>
                <div className="flex justify-center">{renderIcon(feature.canny)}</div>
                <div className="flex justify-center">{renderIcon(feature.manual)}</div>
                <div className="flex justify-center">{renderIcon(feature.generic)}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function UseCaseCards() {
  const useCases = [
    {
      icon: "🏥",
      iconComponent: Users,
      title: "Healthcare Professional",
      description: "Leverage your clinical knowledge on health policy and pharma markets. Your insider understanding of drug development and regulations is invaluable.",
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      icon: "💻",
      iconComponent: Zap,
      title: "Tech Insider",
      description: "Your industry knowledge predicts product launches and regulatory moves. Understanding tech trends gives you an edge on innovation markets.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: "🏈",
      iconComponent: Target,
      title: "Sports Enthusiast",
      description: "Deep fan knowledge translates to sports prediction edge. Years of following teams, players, and stats pay off in prediction markets.",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: "🌍",
      iconComponent: Globe,
      title: "Regional Expert",
      description: "Local knowledge beats distant analysts on geopolitical events. Living in or deeply understanding a region provides unique market insights.",
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ];

  return (
    <section id="use-cases" className="py-20 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Use Cases</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Your Expertise,{" "}
            <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">Your Edge</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how different professionals are using Canny to monetize their knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <Card 
              key={index} 
              className="p-6 hover:-translate-y-1 transition-transform duration-300 group"
              data-testid={`card-usecase-${index}`}
            >
              <div className={`w-12 h-12 rounded-xl ${useCase.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <useCase.iconComponent className={`w-6 h-6 ${useCase.color}`} />
              </div>
              <h3 className="text-lg font-bold mb-2">{useCase.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{useCase.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Biotech Analyst",
      avatar: "SC",
      quote: "Canny helped me realize my pharmaceutical knowledge was worth more than I thought. I've consistently outperformed on FDA approval markets.",
      profit: "+$12,400",
      color: "bg-primary",
    },
    {
      name: "Marcus Johnson",
      role: "Sports Journalist",
      avatar: "MJ",
      quote: "As someone who covers the NBA daily, Canny showed me exactly which markets my expertise applies to. Game changer for my side income.",
      profit: "+$8,750",
      color: "bg-accent",
    },
    {
      name: "Elena Rodriguez",
      role: "Political Strategist",
      avatar: "ER",
      quote: "The edge analysis feature is incredible. I can see exactly why my background in local politics gives me an advantage on certain markets.",
      profit: "+$15,200",
      color: "bg-chart-3",
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Testimonials</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Experts</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from professionals who have turned their knowledge into prediction market success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 relative" data-testid={`card-testimonial-${index}`}>
              <div className="absolute -top-3 right-6">
                <Badge className="bg-chart-3/20 text-chart-3 border-chart-3/30 font-bold">
                  {testimonial.profit}
                </Badge>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed italic">"{testimonial.quote}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { toast } = useToast();
  
  const form = useForm<InsertEmailSubscriber>({
    resolver: zodResolver(insertEmailSubscriberSchema),
    defaultValues: {
      email: "",
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: InsertEmailSubscriber) => {
      const response = await apiRequest("POST", "/api/subscribe", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Welcome aboard!",
        description: data.message,
      });
      form.reset();
    },
    onError: async (error: any) => {
      let message = "Something went wrong. Please try again.";
      if (error.message) {
        message = error.message;
      }
      toast({
        title: "Subscription failed",
        description: message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertEmailSubscriber) => {
    subscribeMutation.mutate(data);
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          Your Knowledge Is Already Valuable.
          <br />
          <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
            Start Profiting From It.
          </span>
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of experts who are monetizing their unique knowledge through AI-powered prediction market insights.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-start justify-center gap-4 max-w-md mx-auto">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-1 w-full">
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="h-12 px-4"
                      data-testid="input-email"
                      disabled={subscribeMutation.isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              size="lg" 
              className="w-full sm:w-auto whitespace-nowrap h-12" 
              data-testid="button-cta-signup"
              disabled={subscribeMutation.isPending}
            >
              {subscribeMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Subscribing...
                </>
              ) : (
                <>
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>
        </Form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>Free forever plan</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>Works with existing accounts</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "API"],
    Resources: ["Blog", "Documentation", "Help Center", "Community"],
    Company: ["About", "Careers", "Press", "Contact"],
    Legal: ["Terms", "Privacy", "Security", "Cookies"],
  };

  return (
    <footer className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">Canny</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Built for prediction market enthusiasts who want to turn their knowledge into profit.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-twitter">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-linkedin">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-github">
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.toLowerCase()}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Canny. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with insight for prediction market enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <LogoBar />
        <HowItWorks />
        <FeatureShowcase />
        <ComparisonTable />
        <UseCaseCards />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
