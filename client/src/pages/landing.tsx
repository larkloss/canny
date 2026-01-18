import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  insertEmailSubscriberSchema,
  type InsertEmailSubscriber,
} from "@shared/schema";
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
  Sparkles,
  LineChart,
  Users,
  Globe,
  ArrowRight,
  Menu,
  Moon,
  Sun,
  Loader2,
  HelpCircle,
  Bug,
  Send,
  Compass,
  BookOpen,
} from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <a
            href="#"
            className="flex items-center gap-2"
            data-testid="link-logo"
          >
            <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-background" />
            </div>
            <span className="font-semibold text-xl">Canny</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-how-it-works"
            >
              How It Works
            </a>
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-features"
            >
              Features
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsDark(!isDark)}
              data-testid="button-theme-toggle"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            <Button
              className="hidden sm:flex rounded-full"
              data-testid="button-get-started"
            >
              Sign up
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
              <a
                href="#how-it-works"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                How It Works
              </a>
              <a
                href="#features"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <Button
                className="w-full rounded-full sm:hidden"
                data-testid="button-get-started-mobile"
              >
                Sign up
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <Badge
            variant="outline"
            className="mb-8 px-4 py-1.5 rounded-full text-sm font-normal border-border/60"
            data-testid="badge-tagline"
          >
            Boost your predictions
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight mb-6 leading-[1.1]">
            Monetize
            <br />
            Your Edge Today
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
            Turn your unique knowledge into profitable insights. Canny helps you
            discover prediction markets that match your expertise.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="rounded-full px-8"
                data-testid="button-hero-cta"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8"
              data-testid="button-hero-demo"
            >
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Feature Tabs - Gleap style */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {[
            { icon: Sparkles, label: "AI support" },
            { icon: Bug, label: "Market analysis" },
            { icon: Send, label: "Insights" },
            { icon: Compass, label: "Discovery" },
            { icon: BookOpen, label: "Knowledge base" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              data-testid={`tab-feature-${index}`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Hero Image Area */}
        <div className="mt-12">
          <div className="bg-gradient-to-b from-[hsl(var(--accent)/0.15)] to-[hsl(var(--highlight)/0.1)] rounded-2xl overflow-hidden aspect-[16/9] max-w-4xl mx-auto relative">
            <div className="w-full h-full flex items-end justify-end p-6 pb-16">
              {/* Chat Preview Card */}
              <div className="bg-card border border-border rounded-xl shadow-lg p-4 max-w-xs">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                    <Sparkles className="w-3 h-3" />
                  </div>
                  <div>
                    <p className="text-xs font-medium">User</p>
                  </div>
                  <X className="w-3 h-3 ml-auto text-muted-foreground" />
                </div>
                <div className="space-y-2 text-xs">
                  <p>
                    <span className="font-medium">
                      Based on what you watched on YouTube last week, you might
                      have an edge on these 3 Kalshi markets.{" "}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Input inside the container */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card border border-border rounded-full px-4 py-2 shadow-lg flex items-center gap-3 w-64">
              <span className="text-sm text-muted-foreground">
                Ask me anything...
              </span>
              <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center ml-auto">
                <ArrowRight className="w-3 h-3" />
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
    "Polymarket",
    "Kalshi",
    "Metaculus",
    "PredictIt",
    "Manifold",
  ];

  return (
    <section className="py-16 border-y border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Integrated with leading prediction markets
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {platforms.map((platform) => (
            <span
              key={platform}
              className="text-lg font-medium text-muted-foreground/60 hover:text-muted-foreground transition-colors"
              data-testid={`logo-${platform.toLowerCase()}`}
            >
              {platform}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Share Your Expertise",
      description:
        "Tell Canny about your background, career, hobbies, and interests through natural conversation.",
    },
    {
      number: "02",
      title: "Discover Markets",
      description:
        "Our AI analyzes thousands of prediction markets to find ones where your knowledge gives you an edge.",
    },
    {
      number: "03",
      title: "Profit From Knowledge",
      description:
        "Get personalized insights and recommendations to make informed predictions and earn from what you know.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif mb-4">
            How Canny Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Three simple steps to turn your knowledge into predictions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center"
              data-testid={`step-${index + 1}`}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted text-muted-foreground text-sm font-medium mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-medium mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureShowcase() {
  const features = [
    {
      id: "ai",
      icon: Brain,
      title: "AI-Powered Analysis",
      description:
        "Advanced language models understand your expertise and match it with relevant markets in real-time.",
      details: [
        "Natural conversation interface",
        "Context-aware recommendations",
        "Continuous learning from your feedback",
      ],
    },
    {
      id: "markets",
      icon: BarChart3,
      title: "Multi-Market Coverage",
      description:
        "Access insights across all major prediction market platforms from a single dashboard.",
      details: [
        "Real-time market data",
        "Cross-platform comparison",
        "Unified portfolio tracking",
      ],
    },
    {
      id: "insights",
      icon: LineChart,
      title: "Personalized Insights",
      description:
        "Get tailored recommendations based on your unique knowledge profile and past performance.",
      details: [
        "Expertise mapping",
        "Performance analytics",
        "Risk assessment tools",
      ],
    },
    {
      id: "alerts",
      icon: Zap,
      title: "Smart Alerts",
      description:
        "Never miss an opportunity with intelligent notifications when relevant markets emerge.",
      details: [
        "Custom alert rules",
        "Market movement alerts",
        "Deadline reminders",
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState("ai");

  return (
    <section id="features" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif mb-4">
            Powerful Features
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to succeed in prediction markets
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-transparent h-auto p-0 mb-12">
            {features.map((feature) => (
              <TabsTrigger
                key={feature.id}
                value={feature.id}
                className="flex flex-col items-center gap-2 p-4 rounded-lg border border-transparent data-[state=active]:border-border data-[state=active]:bg-card"
                data-testid={`tab-${feature.id}`}
              >
                <feature.icon className="w-5 h-5" />
                <span className="text-xs font-medium">
                  {feature.title.split(" ")[0]}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {features.map((feature) => (
            <TabsContent key={feature.id} value={feature.id} className="mt-0">
              <Card className="p-8 border-border/50">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 mb-4">
                      <feature.icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <h3 className="text-xl font-medium mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, index) => (
                        <li
                          key={index}
                          className="flex items-center gap-2 text-sm"
                        >
                          <Check className="w-4 h-4 text-accent" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-muted/50 rounded-lg aspect-video flex items-center justify-center">
                    <feature.icon className="w-16 h-16 text-muted-foreground/30" />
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
    {
      name: "AI-Powered Market Matching",
      canny: true,
      manual: false,
      forums: "partial",
      newsletters: false,
    },
    {
      name: "Personalized Recommendations",
      canny: true,
      manual: false,
      forums: false,
      newsletters: "partial",
    },
    {
      name: "Real-Time Alerts",
      canny: true,
      manual: false,
      forums: false,
      newsletters: false,
    },
    {
      name: "Multi-Platform Integration",
      canny: true,
      manual: true,
      forums: false,
      newsletters: false,
    },
    {
      name: "Knowledge-Based Insights",
      canny: true,
      manual: false,
      forums: "partial",
      newsletters: false,
    },
    {
      name: "Performance Analytics",
      canny: true,
      manual: "partial",
      forums: false,
      newsletters: false,
    },
  ];

  const renderStatus = (status: boolean | string) => {
    if (status === true) return <Check className="w-4 h-4 text-foreground" />;
    if (status === false)
      return <X className="w-4 h-4 text-muted-foreground/40" />;
    return <span className="text-xs text-muted-foreground">Partial</span>;
  };

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif mb-4">
            Why Choose Canny
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See how we compare to traditional approaches
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full" data-testid="comparison-table">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 pr-4 font-medium text-sm">
                  Feature
                </th>
                <th className="text-center py-4 px-4 font-medium text-sm">
                  Canny
                </th>
                <th className="text-center py-4 px-4 font-medium text-sm text-muted-foreground">
                  Manual Research
                </th>
                <th className="text-center py-4 px-4 font-medium text-sm text-muted-foreground">
                  Forums
                </th>
                <th className="text-center py-4 px-4 font-medium text-sm text-muted-foreground">
                  Newsletters
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-4 pr-4 text-sm">{feature.name}</td>
                  <td className="py-4 px-4 text-center">
                    {renderStatus(feature.canny)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {renderStatus(feature.manual)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {renderStatus(feature.forums)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {renderStatus(feature.newsletters)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  const useCases = [
    {
      icon: Users,
      title: "Finance Professionals",
      description:
        "Leverage your market knowledge for election and economic predictions",
    },
    {
      icon: Brain,
      title: "Tech Experts",
      description: "Predict product launches, AI developments, and tech trends",
    },
    {
      icon: Globe,
      title: "Political Analysts",
      description:
        "Turn your understanding of politics into profitable insights",
    },
    {
      icon: BarChart3,
      title: "Sports Enthusiasts",
      description: "Apply your sports knowledge to prediction markets",
    },
  ];

  return (
    <section id="use-cases" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif mb-4">
            Built for Everyone
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            No matter your background, your knowledge has value
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              className="p-6 border-border/50"
              data-testid={`usecase-${index}`}
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-4">
                <useCase.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-2">{useCase.title}</h3>
              <p className="text-sm text-muted-foreground">
                {useCase.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Canny helped me discover markets I never knew existed. My background in biotech finally pays off in ways I didn't expect.",
      name: "Dr. Sarah Chen",
      role: "Biotech Researcher",
      metric: "+47% accuracy",
    },
    {
      quote:
        "As a political journalist, I thought I knew all the prediction markets. Canny showed me opportunities I was completely missing.",
      name: "Michael Torres",
      role: "Political Analyst",
      metric: "+$12,400 profit",
    },
    {
      quote:
        "The AI understands context in a way that feels almost human. It connects dots between my expertise and markets perfectly.",
      name: "Emily Watson",
      role: "Climate Scientist",
      metric: "+62% ROI",
    },
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif mb-4">
            Loved by Experts
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See what our users are saying
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 border-border/50"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary" className="text-xs">
                  {testimonial.metric}
                </Badge>
              </div>
              <p className="text-sm mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-sm font-medium">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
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
    defaultValues: { email: "" },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: InsertEmailSubscriber) => {
      const response = await apiRequest("POST", "/api/subscribe", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({ title: "Welcome aboard!", description: data.message });
      form.reset();
    },
    onError: async (error: any) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertEmailSubscriber) => {
    subscribeMutation.mutate(data);
  };

  return (
    <section className="py-24 bg-card/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-serif mb-4">
          Start profiting from
          <br />
          your knowledge today
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Join thousands of experts who are monetizing their unique knowledge
          through AI-powered prediction market insights.
        </p>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-md mx-auto"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="h-11 rounded-full px-5"
                      data-testid="input-email"
                      disabled={subscribeMutation.isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-left mt-1" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="rounded-full h-11 px-6"
              data-testid="button-cta-signup"
              disabled={subscribeMutation.isPending}
            >
              {subscribeMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Get Started"
              )}
            </Button>
          </form>
        </Form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Free forever plan</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>No credit card required</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "API"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Resources: ["Documentation", "Help Center", "Community", "Status"],
    Legal: ["Privacy", "Terms", "Security"],
  };

  return (
    <footer className="py-16 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <a
              href="#"
              className="flex items-center gap-2 mb-4"
              data-testid="footer-logo"
            >
              <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-background" />
              </div>
              <span className="font-semibold text-lg">Canny</span>
            </a>
            <p className="text-sm text-muted-foreground">
              Turn what you know into what you earn.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium text-sm mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`footer-link-${link.toLowerCase()}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            2025 Canny. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="social-x"
            >
              <FaXTwitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <LogoBar />
        <HowItWorksSection />
        <FeatureShowcase />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
