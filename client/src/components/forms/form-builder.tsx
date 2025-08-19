import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  X, 
  Save, 
  Eye, 
  Plus,
  Trash2,
  GripVertical,
  Type,
  AlignLeft,
  List,
  CheckSquare,
  Circle,
  Calendar
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import type { Form, InsertForm } from "@shared/schema";

interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

interface FormBuilderProps {
  form: Form | null;
  onClose: () => void;
  onSave: () => void;
}

const fieldTypes = [
  { type: 'text', label: 'Text Input', icon: Type },
  { type: 'textarea', label: 'Textarea', icon: AlignLeft },
  { type: 'select', label: 'Dropdown', icon: List },
  { type: 'checkbox', label: 'Checkbox', icon: CheckSquare },
  { type: 'radio', label: 'Radio Button', icon: Circle },
  { type: 'date', label: 'Date Picker', icon: Calendar },
];

export default function FormBuilder({ form, onClose, onSave }: FormBuilderProps) {
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    isPublic: boolean;
  }>({
    title: form?.title || "Untitled Form",
    description: form?.description || "",
    isPublic: form?.isPublic || false,
  });

  const [fields, setFields] = useState<FormField[]>([]);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (form?.fields && Array.isArray(form.fields)) {
      setFields(form.fields.map((field: any) => ({
        id: field.id || Math.random().toString(36).substr(2, 9),
        ...field
      })));
    }
  }, [form]);

  const saveFormMutation = useMutation({
    mutationFn: async (formPayload: InsertForm) => {
      if (form?.id) {
        const response = await apiRequest("PUT", `/api/forms/${form.id}`, formPayload);
        return await response.json();
      } else {
        const response = await apiRequest("POST", "/api/forms", formPayload);
        return await response.json();
      }
    },
    onSuccess: () => {
      toast({
        title: "Form Saved",
        description: "Your form has been saved successfully.",
      });
      onSave();
    },
    onError: () => {
      toast({
        title: "Save Failed",
        description: "Failed to save form. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addField = (type: FormField['type']) => {
    const newField: FormField = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      label: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: type === 'text' || type === 'textarea' ? 'Enter text...' : undefined,
      required: false,
      options: ['select', 'checkbox', 'radio'].includes(type) ? ['Option 1', 'Option 2'] : undefined,
    };
    setFields([...fields, newField]);
    setSelectedField(newField);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(field => 
      field.id === id ? { ...field, ...updates } : field
    ));
    if (selectedField?.id === id) {
      setSelectedField({ ...selectedField, ...updates });
    }
  };

  const deleteField = (id: string) => {
    setFields(fields.filter(field => field.id !== id));
    if (selectedField?.id === id) {
      setSelectedField(null);
    }
  };

  const handleSave = () => {
    if (!user) return;
    
    const formPayload: InsertForm = {
      title: formData.title,
      userId: user.id,
      description: formData.description,
      isPublic: formData.isPublic,
      fields: fields,
    };

    saveFormMutation.mutate(formPayload);
  };

  const renderFieldPreview = (field: FormField) => {
    switch (field.type) {
      case 'text':
        return (
          <Input
            placeholder={field.placeholder}
            disabled
            data-testid={`preview-field-${field.id}`}
          />
        );
      case 'textarea':
        return (
          <Textarea
            placeholder={field.placeholder}
            rows={3}
            disabled
            data-testid={`preview-field-${field.id}`}
          />
        );
      case 'select':
        return (
          <Select disabled data-testid={`preview-field-${field.id}`}>
            <SelectTrigger>
              <SelectValue placeholder="Select option..." />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option, idx) => (
                <SelectItem key={idx} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'checkbox':
        return (
          <div className="space-y-2" data-testid={`preview-field-${field.id}`}>
            {field.options?.map((option, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <Checkbox disabled id={`${field.id}-${idx}`} />
                <Label htmlFor={`${field.id}-${idx}`}>{option}</Label>
              </div>
            ))}
          </div>
        );
      case 'radio':
        return (
          <RadioGroup disabled data-testid={`preview-field-${field.id}`}>
            {field.options?.map((option, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`${field.id}-${idx}`} />
                <Label htmlFor={`${field.id}-${idx}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        );
      case 'date':
        return (
          <Input
            type="date"
            disabled
            data-testid={`preview-field-${field.id}`}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
      {/* Component Palette */}
      <Card className="shadow-material-1">
        <CardHeader>
          <CardTitle className="text-lg" data-testid="text-components-title">Components</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {fieldTypes.map((fieldType) => (
              <Button
                key={fieldType.type}
                variant="ghost"
                className="w-full justify-start h-auto p-3 border border-gray-200 hover:border-primary"
                onClick={() => addField(fieldType.type as FormField['type'])}
                data-testid={`add-field-${fieldType.type}`}
              >
                <fieldType.icon className="h-4 w-4 mr-2 text-gray-500" />
                <span className="text-sm font-medium">{fieldType.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Form Canvas */}
      <div className="lg:col-span-2">
        <Card className="shadow-material-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="text-lg font-bold border-none p-0 h-auto focus-visible:ring-0"
                  data-testid="input-form-title"
                />
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Form description..."
                  className="text-sm text-gray-600 border-none p-0 h-auto focus-visible:ring-0 mt-1"
                  data-testid="input-form-description"
                />
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPreview(!isPreview)}
                  data-testid="button-toggle-preview"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  {isPreview ? "Edit" : "Preview"}
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={saveFormMutation.isPending}
                  data-testid="button-save-form"
                >
                  <Save className="h-4 w-4 mr-1" />
                  {saveFormMutation.isPending ? "Saving..." : "Save"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  data-testid="button-close-builder"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="min-h-[500px] border-2 border-dashed border-gray-300 rounded-lg p-6">
              {fields.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Plus className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p data-testid="text-empty-form">Drag components here to start building your form</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedField?.id === field.id 
                          ? 'border-primary bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedField(field)}
                      data-testid={`form-field-${field.id}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <GripVertical className="h-4 w-4 text-gray-400" />
                          <Label className="font-medium">
                            {field.label} {field.required && <span className="text-red-500">*</span>}
                          </Label>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteField(field.id);
                          }}
                          data-testid={`delete-field-${field.id}`}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                      {renderFieldPreview(field)}
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled
                      className="w-full sm:w-auto"
                      data-testid="preview-submit-button"
                    >
                      Submit Form
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Properties Panel */}
      <Card className="shadow-material-1">
        <CardHeader>
          <CardTitle className="text-lg" data-testid="text-properties-title">Properties</CardTitle>
        </CardHeader>
        <CardContent>
          {selectedField ? (
            <div className="space-y-4">
              <div>
                <Label>Field Label</Label>
                <Input
                  value={selectedField.label}
                  onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                  data-testid="input-field-label"
                />
              </div>
              
              {(selectedField.type === 'text' || selectedField.type === 'textarea') && (
                <div>
                  <Label>Placeholder</Label>
                  <Input
                    value={selectedField.placeholder || ''}
                    onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                    data-testid="input-field-placeholder"
                  />
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Switch
                  checked={selectedField.required}
                  onCheckedChange={(checked) => updateField(selectedField.id, { required: checked })}
                  data-testid="switch-field-required"
                />
                <Label>Required Field</Label>
              </div>

              {selectedField.options && (
                <div>
                  <Label>Options</Label>
                  <div className="space-y-2">
                    {selectedField.options.map((option, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Input
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...selectedField.options!];
                            newOptions[idx] = e.target.value;
                            updateField(selectedField.id, { options: newOptions });
                          }}
                          data-testid={`input-option-${idx}`}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            const newOptions = selectedField.options!.filter((_, i) => i !== idx);
                            updateField(selectedField.id, { options: newOptions });
                          }}
                          data-testid={`delete-option-${idx}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newOptions = [...selectedField.options!, `Option ${selectedField.options!.length + 1}`];
                        updateField(selectedField.id, { options: newOptions });
                      }}
                      data-testid="button-add-option"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Option
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label>Form Settings</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.isPublic}
                  onCheckedChange={(checked) => setFormData({ ...formData, isPublic: checked })}
                  data-testid="switch-form-public"
                />
                <Label>Make form public</Label>
              </div>
              <p className="text-sm text-gray-500" data-testid="text-no-field-selected">
                Select a field to edit its properties
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
