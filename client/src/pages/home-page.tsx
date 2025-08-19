import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { 
  Globe, 
  Bookmark, 
  FileText, 
  Clock, 
  Search, 
  Key, 
  Calculator,
  Chrome,
  ArrowRight
} from "lucide-react";

interface DashboardStats {
  searchesToday: number;
  bookmarks: number;
  formsCreated: number;
  timeSaved: string;
}

interface ActivityItem {
  type: 'search' | 'bookmark' | 'form';
  description: string;
  timestamp: string;
}

export default function HomePage() {
  const { user } = useAuth();
  
  const { data: stats } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard/stats'],
    queryFn: async () => {
      // Mock stats data - in production this would come from analytics
      return {
        searchesToday: 247,
        bookmarks: 89,
        formsCreated: 12,
        timeSaved: "4.2h"
      };
    }
  });

  const { data: recentActivity } = useQuery<ActivityItem[]>({
    queryKey: ['/api/dashboard/activity'],
    queryFn: async () => {
      // Mock activity data - in production this would come from user's actual activity
      return [
        {
          type: 'search',
          description: 'Searched "React best practices"',
          timestamp: '2 minutes ago'
        },
        {
          type: 'bookmark',
          description: 'Bookmarked "MDN Web Docs"',
          timestamp: '15 minutes ago'
        },
        {
          type: 'form',
          description: 'Created form "Customer Feedback"',
          timestamp: '1 hour ago'
        }
      ];
    }
  });

  const quickAccessItems = [
    {
      title: "Chrome",
      description: "Secure browsing",
      icon: Chrome,
      href: "/browser",
      color: "text-blue-500"
    },
    {
      title: "Passwords",
      description: "Manage logins",
      icon: Key,
      href: "/browser",
      color: "text-green-500"
    },
    {
      title: "Forms",
      description: "Create surveys",
      icon: FileText,
      href: "/forms",
      color: "text-purple-500"
    },
    {
      title: "Tools",
      description: "Productivity suite",
      icon: Calculator,
      href: "/productivity",
      color: "text-orange-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-primary-gradient text-white rounded-lg shadow-material-2 p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-2/3">
              <h1 className="text-4xl font-bold mb-4" data-testid="text-welcome-title">
                Welcome to PAIR, {user?.firstName || user?.username || 'User'}!
              </h1>
              <p className="text-xl opacity-90 mb-6" data-testid="text-welcome-description">
                Your comprehensive productivity platform with integrated browser, search, and collaboration tools.
              </p>
              <div className="flex space-x-4">
                <Link href="/browser">
                  <Button 
                    className="bg-white text-primary hover:bg-gray-100 ripple-effect"
                    data-testid="button-launch-browser"
                  >
                    Launch Chrome
                  </Button>
                </Link>
                <Link href="/forms">
                  <Button 
                    variant="outline" 
                    className="border-white text-white hover:bg-white hover:text-primary"
                    data-testid="button-create-form"
                  >
                    Create Form
                  </Button>
                </Link>
              </div>
            </div>
            <div className="md:w-1/3 mt-6 md:mt-0">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Modern workspace with computer and productivity tools" 
                className="rounded-lg shadow-lg w-full"
                data-testid="img-hero-workspace"
              />
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-material-1">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Globe className="text-blue-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600" data-testid="text-searches-label">
                    Searches Today
                  </p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-searches-count">
                    {stats?.searchesToday || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-material-1">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-full">
                  <Bookmark className="text-green-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600" data-testid="text-bookmarks-label">
                    Bookmarks
                  </p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-bookmarks-count">
                    {stats?.bookmarks || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-material-1">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-full">
                  <FileText className="text-purple-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600" data-testid="text-forms-label">
                    Forms Created
                  </p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-forms-count">
                    {stats?.formsCreated || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-material-1">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-full">
                  <Clock className="text-orange-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600" data-testid="text-time-saved-label">
                    Time Saved
                  </p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-time-saved-value">
                    {stats?.timeSaved || "0h"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Quick Access */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Activity */}
          <Card className="shadow-material-1">
            <CardHeader>
              <CardTitle data-testid="text-recent-activity-title">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity?.map((activity, index) => (
                  <div 
                    key={index} 
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-md"
                    data-testid={`activity-item-${index}`}
                  >
                    {activity.type === 'search' && <Search className="text-blue-500 h-5 w-5" />}
                    {activity.type === 'bookmark' && <Bookmark className="text-green-500 h-5 w-5" />}
                    {activity.type === 'form' && <FileText className="text-purple-500 h-5 w-5" />}
                    <div className="flex-1">
                      <p className="text-sm font-medium" data-testid={`activity-description-${index}`}>
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-500" data-testid={`activity-timestamp-${index}`}>
                        {activity.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Access */}
          <Card className="shadow-material-1">
            <CardHeader>
              <CardTitle data-testid="text-quick-access-title">Quick Access</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {quickAccessItems.map((item) => (
                  <Link key={item.title} href={item.href}>
                    <Button
                      variant="ghost"
                      className="h-auto p-4 text-left border border-gray-200 hover:border-primary hover:bg-blue-50 transition-colors flex flex-col items-start space-y-2"
                      data-testid={`quick-access-${item.title.toLowerCase()}`}
                    >
                      <item.icon className={`${item.color} h-6 w-6`} />
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.description}</p>
                      </div>
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feature Highlights */}
        <Card className="shadow-material-1">
          <CardHeader>
            <CardTitle data-testid="text-features-title">Platform Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Secure browsing with privacy protection" 
                  className="rounded-lg mb-4 w-full"
                  data-testid="img-feature-secure-browsing"
                />
                <h4 className="font-bold text-gray-900 mb-2" data-testid="text-feature-browsing-title">
                  Secure Browsing
                </h4>
                <p className="text-sm text-gray-600" data-testid="text-feature-browsing-description">
                  Chrome-like interface with enhanced privacy and built-in password management.
                </p>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Form creation interface with drag and drop" 
                  className="rounded-lg mb-4 w-full"
                  data-testid="img-feature-smart-forms"
                />
                <h4 className="font-bold text-gray-900 mb-2" data-testid="text-feature-forms-title">
                  Smart Forms
                </h4>
                <p className="text-sm text-gray-600" data-testid="text-feature-forms-description">
                  Drag-and-drop form builder with advanced validation and response analytics.
                </p>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Productivity tools dashboard with charts and analytics" 
                  className="rounded-lg mb-4 w-full"
                  data-testid="img-feature-productivity"
                />
                <h4 className="font-bold text-gray-900 mb-2" data-testid="text-feature-productivity-title">
                  Productivity Suite
                </h4>
                <p className="text-sm text-gray-600" data-testid="text-feature-productivity-description">
                  Integrated text editor, calculator, notes, and file management in one place.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
