import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import TextEditor from "@/components/productivity/text-editor";
import Calculator from "@/components/productivity/calculator";
import FileManager from "@/components/productivity/file-manager";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Edit, 
  Calculator as CalculatorIcon, 
  StickyNote, 
  FolderOpen,
  FileText,
  Plus,
  Save,
  Trash2
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Note } from "@shared/schema";

export default function ProductivityPage() {
  const [activeQuickNote, setActiveQuickNote] = useState("");
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: notes, isLoading: notesLoading } = useQuery<Note[]>({
    queryKey: ['/api/notes'],
  });

  const { data: recentDocuments } = useQuery({
    queryKey: ['/api/files'],
    queryFn: async () => {
      // Mock recent documents data
      return [
        {
          id: "1",
          name: "Project Proposal Draft",
          type: "document",
          modifiedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          icon: "fas fa-file-alt",
          color: "text-blue-500"
        },
        {
          id: "2",
          name: "Q4 Presentation",
          type: "presentation",
          modifiedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          icon: "fas fa-file-powerpoint",
          color: "text-red-500"
        },
        {
          id: "3",
          name: "API Documentation",
          type: "code",
          modifiedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          icon: "fas fa-file-code",
          color: "text-green-500"
        }
      ];
    }
  });

  const saveNoteMutation = useMutation({
    mutationFn: async (note: { title: string; content: string }) => {
      const response = await apiRequest("POST", "/api/notes", note);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/notes'] });
      setActiveQuickNote("");
      toast({
        title: "Note Saved",
        description: "Your note has been saved successfully.",
      });
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/notes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/notes'] });
      toast({
        title: "Note Deleted",
        description: "Note has been deleted successfully.",
      });
    },
  });

  const productivityTools = [
    {
      title: "Text Editor",
      description: "Rich text editor with formatting options and export capabilities.",
      icon: Edit,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      component: "text-editor"
    },
    {
      title: "Calculator",
      description: "Advanced calculator for mathematical operations and calculations.",
      icon: CalculatorIcon,
      color: "text-green-600",
      bgColor: "bg-green-100",
      component: "calculator"
    },
    {
      title: "File Manager",
      description: "Organize and manage your files with folder structure and preview.",
      icon: FolderOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      component: "file-manager"
    }
  ];

  const handleSaveQuickNote = () => {
    if (activeQuickNote.trim()) {
      saveNoteMutation.mutate({
        title: `Quick Note - ${new Date().toLocaleDateString()}`,
        content: activeQuickNote,
      });
    }
  };

  const renderSelectedTool = () => {
    switch (selectedTool) {
      case "text-editor":
        return <TextEditor onClose={() => setSelectedTool(null)} />;
      case "calculator":
        return <Calculator onClose={() => setSelectedTool(null)} />;
      case "file-manager":
        return <FileManager onClose={() => setSelectedTool(null)} />;
      default:
        return null;
    }
  };

  if (selectedTool) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderSelectedTool()}
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-productivity-title">
            Productivity Suite
          </h1>
          <p className="text-gray-600" data-testid="text-productivity-description">
            Integrated tools to boost your productivity
          </p>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {productivityTools.map((tool) => (
            <Card key={tool.component} className="shadow-material-1 hover:shadow-material-2 transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`p-2 ${tool.bgColor} rounded-lg`}>
                    <tool.icon className={`${tool.color} h-6 w-6`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900" data-testid={`tool-title-${tool.component}`}>
                    {tool.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4" data-testid={`tool-description-${tool.component}`}>
                  {tool.description}
                </p>
                <Button
                  className="w-full ripple-effect"
                  onClick={() => setSelectedTool(tool.component)}
                  data-testid={`button-open-${tool.component}`}
                >
                  Open {tool.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Quick Notes */}
          <Card className="shadow-material-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <StickyNote className="h-5 w-5 mr-2 text-yellow-600" />
                  Quick Notes
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                rows={4}
                placeholder="Write your note here..."
                value={activeQuickNote}
                onChange={(e) => setActiveQuickNote(e.target.value)}
                className="mb-4"
                data-testid="textarea-quick-note"
              />
              <Button
                onClick={handleSaveQuickNote}
                disabled={!activeQuickNote.trim() || saveNoteMutation.isPending}
                className="w-full ripple-effect"
                data-testid="button-save-quick-note"
              >
                <Save className="h-4 w-4 mr-2" />
                {saveNoteMutation.isPending ? "Saving..." : "Save Note"}
              </Button>

              {/* Recent Notes */}
              {notes && notes.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-medium text-gray-900 mb-3" data-testid="text-recent-notes-title">
                    Recent Notes
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {notes.slice(0, 5).map((note) => (
                      <div
                        key={note.id}
                        className="flex items-start justify-between p-2 border border-gray-200 rounded hover:border-primary group"
                        data-testid={`note-item-${note.id}`}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate" data-testid={`note-title-${note.id}`}>
                            {note.title}
                          </p>
                          <p className="text-xs text-gray-500 truncate" data-testid={`note-content-preview-${note.id}`}>
                            {note.content.substring(0, 60)}...
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => deleteNoteMutation.mutate(note.id)}
                          data-testid={`button-delete-note-${note.id}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* File Browser */}
          <Card className="shadow-material-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FolderOpen className="h-5 w-5 mr-2 text-blue-600" />
                Quick File Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { name: "Documents", icon: "fas fa-folder", color: "text-blue-500", count: "15 files" },
                  { name: "Images", icon: "fas fa-folder", color: "text-blue-500", count: "8 files" },
                  { name: "Report.pdf", icon: "fas fa-file-pdf", color: "text-red-500", size: "2.5 MB" },
                  { name: "Budget.xlsx", icon: "fas fa-file-excel", color: "text-green-500", size: "580 KB" }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary cursor-pointer text-center transition-colors"
                    data-testid={`file-item-${index}`}
                  >
                    <i className={`${item.icon} ${item.color} text-2xl mb-2`}></i>
                    <p className="text-sm font-medium" data-testid={`file-name-${index}`}>
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500" data-testid={`file-info-${index}`}>
                      {item.count || item.size}
                    </p>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setSelectedTool("file-manager")}
                data-testid="button-open-full-file-manager"
              >
                <FolderOpen className="h-4 w-4 mr-2" />
                Open Full File Manager
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Documents */}
        <Card className="shadow-material-1">
          <CardHeader>
            <CardTitle data-testid="text-recent-documents-title">Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDocuments?.map((doc: any) => (
                <div
                  key={doc.id}
                  className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg hover:border-primary transition-colors"
                  data-testid={`recent-doc-${doc.id}`}
                >
                  <i className={`${doc.icon} ${doc.color} text-xl`}></i>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900" data-testid={`recent-doc-name-${doc.id}`}>
                      {doc.name}
                    </p>
                    <p className="text-sm text-gray-500" data-testid={`recent-doc-modified-${doc.id}`}>
                      Modified {new Date(doc.modifiedAt).toLocaleString()}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    data-testid={`button-open-recent-doc-${doc.id}`}
                  >
                    Open
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
