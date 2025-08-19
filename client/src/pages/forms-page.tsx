import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import FormBuilder from "@/components/forms/form-builder";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, FileText, Eye, Edit, Trash2, Users, BarChart3 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Form, FormResponse } from "@shared/schema";

interface FormTemplate {
  id: string;
  name: string;
  description: string;
  fields: any[];
  image: string;
}

export default function FormsPage() {
  const [selectedForm, setSelectedForm] = useState<Form | null>(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: forms, isLoading: formsLoading } = useQuery<Form[]>({
    queryKey: ['/api/forms'],
  });

  const deleteForme = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/forms/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
      toast({
        title: "Form Deleted",
        description: "Form has been deleted successfully.",
      });
    },
  });

  const templates: FormTemplate[] = [
    {
      id: "contact",
      name: "Contact Form",
      description: "Basic contact form with name, email, and message fields.",
      fields: [
        { type: "text", label: "Full Name", required: true },
        { type: "email", label: "Email Address", required: true },
        { type: "textarea", label: "Message", required: false }
      ],
      image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      id: "survey",
      name: "Survey Form",
      description: "Multi-step survey with various question types and logic.",
      fields: [
        { type: "text", label: "Name", required: true },
        { type: "radio", label: "Satisfaction Level", options: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied"] },
        { type: "checkbox", label: "Features Used", options: ["Feature A", "Feature B", "Feature C"] }
      ],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      id: "registration",
      name: "Registration Form",
      description: "User registration with profile information and preferences.",
      fields: [
        { type: "text", label: "First Name", required: true },
        { type: "text", label: "Last Name", required: true },
        { type: "email", label: "Email", required: true },
        { type: "select", label: "Department", options: ["Sales", "Marketing", "Engineering", "Support"] }
      ],
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    }
  ];

  const createFormFromTemplate = (template: FormTemplate) => {
    const newForm: Partial<Form> = {
      title: template.name,
      description: template.description,
      fields: template.fields,
      isPublic: false,
    };
    setSelectedForm(newForm as Form);
    setIsBuilderOpen(true);
  };

  const startNewForm = () => {
    const newForm: Partial<Form> = {
      title: "Untitled Form",
      description: "",
      fields: [],
      isPublic: false,
    };
    setSelectedForm(newForm as Form);
    setIsBuilderOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-forms-title">
            Form Builder
          </h1>
          <p className="text-gray-600" data-testid="text-forms-description">
            Create beautiful forms with our drag-and-drop interface
          </p>
        </div>

        {isBuilderOpen ? (
          <FormBuilder
            form={selectedForm}
            onClose={() => {
              setIsBuilderOpen(false);
              setSelectedForm(null);
            }}
            onSave={() => {
              queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
              setIsBuilderOpen(false);
              setSelectedForm(null);
            }}
          />
        ) : (
          <Tabs defaultValue="forms" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="forms" data-testid="tab-my-forms">
                <FileText className="h-4 w-4 mr-2" />
                My Forms
              </TabsTrigger>
              <TabsTrigger value="templates" data-testid="tab-templates">
                <Eye className="h-4 w-4 mr-2" />
                Templates
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forms">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold" data-testid="text-my-forms-title">
                  Your Forms
                </h2>
                <Button
                  onClick={startNewForm}
                  className="ripple-effect"
                  data-testid="button-create-new-form"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Form
                </Button>
              </div>

              {formsLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded mb-4"></div>
                        <div className="flex space-x-2">
                          <div className="h-8 bg-gray-200 rounded w-16"></div>
                          <div className="h-8 bg-gray-200 rounded w-16"></div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : forms && forms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {forms.map((form) => (
                    <Card key={form.id} className="shadow-material-1 hover:shadow-material-2 transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-lg" data-testid={`form-title-${form.id}`}>
                            {form.title}
                          </CardTitle>
                          <Badge 
                            variant={form.isPublic ? "default" : "secondary"}
                            data-testid={`form-visibility-${form.id}`}
                          >
                            {form.isPublic ? "Public" : "Private"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600" data-testid={`form-description-${form.id}`}>
                          {form.description || "No description"}
                        </p>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                          <Users className="h-4 w-4" />
                          <span data-testid={`form-fields-count-${form.id}`}>
                            {Array.isArray(form.fields) ? form.fields.length : 0} fields
                          </span>
                          <BarChart3 className="h-4 w-4 ml-2" />
                          <span>0 responses</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedForm(form);
                              setIsBuilderOpen(true);
                            }}
                            data-testid={`button-edit-form-${form.id}`}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            data-testid={`button-view-form-${form.id}`}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteForme.mutate(form.id)}
                            className="text-red-600 hover:text-red-700"
                            data-testid={`button-delete-form-${form.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="shadow-material-1">
                  <CardContent className="text-center py-12">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2" data-testid="text-no-forms-title">
                      No forms yet
                    </h3>
                    <p className="text-gray-600 mb-4" data-testid="text-no-forms-description">
                      Get started by creating your first form or choosing from our templates.
                    </p>
                    <Button 
                      onClick={startNewForm}
                      className="ripple-effect"
                      data-testid="button-create-first-form"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your First Form
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="templates">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2" data-testid="text-templates-title">
                  Form Templates
                </h2>
                <p className="text-gray-600" data-testid="text-templates-description">
                  Start with a pre-built template and customize it to your needs
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => (
                  <Card 
                    key={template.id} 
                    className="shadow-material-1 hover:shadow-material-2 transition-shadow cursor-pointer"
                    onClick={() => createFormFromTemplate(template)}
                    data-testid={`template-${template.id}`}
                  >
                    <CardContent className="p-0">
                      <img
                        src={template.image}
                        alt={template.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                        data-testid={`template-image-${template.id}`}
                      />
                      <div className="p-4">
                        <h3 className="font-bold text-gray-900 mb-2" data-testid={`template-name-${template.id}`}>
                          {template.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3" data-testid={`template-description-${template.id}`}>
                          {template.description}
                        </p>
                        <div className="flex items-center text-xs text-gray-500">
                          <FileText className="h-3 w-3 mr-1" />
                          <span data-testid={`template-fields-count-${template.id}`}>
                            {template.fields.length} fields
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}
      </main>

      <Footer />
    </div>
  );
}
