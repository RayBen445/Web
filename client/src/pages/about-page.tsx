import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Eye, 
  Heart,
  Mail,
  MessageCircle,
  Send,
  Users,
  Award,
  Clock,
  ExternalLink
} from "lucide-react";

export default function AboutPage() {
  const missionValues = [
    {
      title: "Our Mission",
      description: "To create innovative technology solutions that empower individuals and businesses to achieve their full potential through seamless digital experiences.",
      icon: Target,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Our Vision",
      description: "To be the leading provider of integrated software platforms that transform how people work, collaborate, and connect in the digital age.",
      icon: Eye,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Our Values",
      description: "Innovation, integrity, user-centricity, and excellence drive everything we do. We believe in creating technology that makes a positive impact.",
      icon: Heart,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    }
  ];

  const companyStats = [
    { label: "Happy Clients", value: "500+", icon: Users },
    { label: "Projects Completed", value: "50+", icon: Award },
    { label: "Support", value: "24/7", icon: Clock }
  ];

  const contactMethods = [
    {
      method: "Email",
      value: "oladoyeheritage445@gmail.com",
      href: "mailto:oladoyeheritage445@gmail.com",
      icon: Mail,
      color: "text-blue-600"
    },
    {
      method: "WhatsApp",
      value: "+234 807 561 4248",
      href: "https://wa.me/2348075614248",
      icon: MessageCircle,
      color: "text-green-600"
    },
    {
      method: "Telegram",
      value: "@Heritage",
      href: "https://t.me/2348075614248",
      icon: Send,
      color: "text-blue-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-about-title">
            About
          </h1>
          <p className="text-gray-600" data-testid="text-about-description">
            Learn more about Cool Shot Systems and our CEO
          </p>
        </div>

        {/* Company Section */}
        <Card className="shadow-material-1 mb-8">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <img 
                  src="https://files.catbox.moe/kablo5.jpg" 
                  alt="Cool Shot Systems Logo" 
                  className="h-24 w-auto mb-6"
                  data-testid="img-company-logo"
                />
                <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-company-name">
                  Cool Shot Systems
                </h2>
                <p className="text-gray-600 mb-6" data-testid="text-company-description-1">
                  Cool Shot Systems is a cutting-edge technology company dedicated to creating innovative software solutions 
                  that empower businesses and individuals to achieve more. Founded with a vision to revolutionize the way 
                  people interact with technology, we specialize in developing comprehensive platforms that combine productivity, 
                  security, and user experience.
                </p>
                <p className="text-gray-600 mb-6" data-testid="text-company-description-2">
                  Our flagship product, PAIR, represents our commitment to creating unified digital experiences that bring 
                  together essential tools like secure browsing, form creation, password management, and productivity suites 
                  into one seamless platform.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {companyStats.map((stat, index) => (
                    <div key={index} className="text-center" data-testid={`company-stat-${index}`}>
                      <p className="text-2xl font-bold text-primary" data-testid={`stat-value-${index}`}>
                        {stat.value}
                      </p>
                      <p className="text-sm text-gray-600" data-testid={`stat-label-${index}`}>
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Modern office space with computers and collaborative workspace" 
                  className="rounded-lg shadow-lg w-full"
                  data-testid="img-office-space"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CEO Profile */}
        <Card className="shadow-material-1 mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl" data-testid="text-ceo-section-title">
              Meet Our CEO
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="text-center lg:text-left">
                <img 
                  src="https://files.catbox.moe/172avo.jpg" 
                  alt="Heritage Oladoye - CEO of Cool Shot Systems" 
                  className="w-48 h-48 rounded-full mx-auto lg:mx-0 mb-6 shadow-lg object-cover"
                  data-testid="img-ceo-photo"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid="text-ceo-name">
                  Heritage Oladoye
                </h3>
                <Badge variant="default" className="mb-4" data-testid="badge-ceo-title">
                  Chief Executive Officer & Founder
                </Badge>
                <p className="text-gray-600 mb-4" data-testid="text-ceo-description-1">
                  Heritage Oladoye is the visionary founder and CEO of Cool Shot Systems. With over a decade of experience 
                  in software development and technology leadership, Heritage has been instrumental in shaping the company's 
                  direction and driving innovation in the digital space.
                </p>
                <p className="text-gray-600 mb-4" data-testid="text-ceo-description-2">
                  Under his leadership, Cool Shot Systems has grown from a small startup to a recognized technology company, 
                  serving clients across multiple industries. Heritage's commitment to excellence and user-centric design 
                  principles has been the driving force behind the development of PAIR and other innovative solutions.
                </p>
                <p className="text-gray-600 mb-6" data-testid="text-ceo-description-3">
                  Heritage holds a degree in Computer Science and is passionate about leveraging technology to solve 
                  real-world problems and improve people's digital experiences.
                </p>
                <div className="flex flex-wrap gap-4">
                  {contactMethods.map((contact, index) => (
                    <a
                      key={index}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-sm hover:opacity-75 transition-opacity"
                      data-testid={`ceo-contact-${contact.method.toLowerCase()}`}
                    >
                      <contact.icon className={`h-4 w-4 ${contact.color}`} />
                      <span>{contact.method}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {missionValues.map((item, index) => (
            <Card key={index} className="shadow-material-1 text-center">
              <CardContent className="p-6">
                <div className={`p-3 ${item.bgColor} rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                  <item.icon className={`${item.color} h-8 w-8`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid={`mission-value-title-${index}`}>
                  {item.title}
                </h3>
                <p className="text-gray-600" data-testid={`mission-value-description-${index}`}>
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Section */}
        <Card className="shadow-material-1 mt-8">
          <CardHeader>
            <CardTitle className="text-center" data-testid="text-contact-section-title">
              Get In Touch
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center p-8">
            <p className="text-gray-600 mb-6" data-testid="text-contact-description">
              Have questions about PAIR or want to learn more about our services? We'd love to hear from you.
            </p>
            <div className="flex justify-center space-x-6">
              {contactMethods.map((contact, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  asChild
                  className="flex items-center space-x-2"
                  data-testid={`button-contact-${contact.method.toLowerCase()}`}
                >
                  <a href={contact.href} target="_blank" rel="noopener noreferrer">
                    <contact.icon className={`h-5 w-5 ${contact.color}`} />
                    <span>{contact.method}</span>
                  </a>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
