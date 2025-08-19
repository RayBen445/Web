import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  X,
  FolderOpen,
  Upload,
  FolderPlus,
  Search,
  Grid,
  List,
  Folder,
  FileText,
  File,
  Image,
  FileVideo,
  FileAudio,
  Download,
  Trash2,
  MoreVertical
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import type { File as FileType } from "@shared/schema";

interface FileManagerProps {
  onClose: () => void;
}

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  mimeType?: string;
  size?: number;
  modifiedAt: string;
}

export default function FileManager({ onClose }: FileManagerProps) {
  const [currentFolder, setCurrentFolder] = useState("/");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { toast } = useToast();

  const { data: files, isLoading } = useQuery({
    queryKey: ['/api/files', currentFolder],
    queryFn: async () => {
      // Mock file data for demonstration
      const mockFiles: FileItem[] = [
        {
          id: "1",
          name: "Documents",
          type: "folder",
          modifiedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Images",
          type: "folder",
          modifiedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Project Report.pdf",
          type: "file",
          mimeType: "application/pdf",
          size: 2500000,
          modifiedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "4",
          name: "Presentation.pptx",
          type: "file",
          mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          size: 1200000,
          modifiedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "5",
          name: "Logo.png",
          type: "file",
          mimeType: "image/png",
          size: 245000,
          modifiedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "6",
          name: "Video.mp4",
          type: "file",
          mimeType: "video/mp4",
          size: 15600000,
          modifiedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ];
      
      return searchQuery 
        ? mockFiles.filter(file => 
            file.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : mockFiles;
    }
  });

  const getFileIcon = (file: FileItem) => {
    if (file.type === 'folder') {
      return <Folder className="h-8 w-8 text-blue-500" />;
    }

    if (!file.mimeType) return <File className="h-8 w-8 text-gray-500" />;

    if (file.mimeType.startsWith('image/')) {
      return <Image className="h-8 w-8 text-purple-500" />;
    }
    if (file.mimeType.startsWith('video/')) {
      return <FileVideo className="h-8 w-8 text-red-500" />;
    }
    if (file.mimeType.startsWith('audio/')) {
      return <FileAudio className="h-8 w-8 text-green-500" />;
    }
    if (file.mimeType.includes('pdf')) {
      return <FileText className="h-8 w-8 text-red-600" />;
    }

    return <File className="h-8 w-8 text-gray-500" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileClick = (file: FileItem) => {
    if (file.type === 'folder') {
      setCurrentFolder(currentFolder === '/' ? `/${file.name}` : `${currentFolder}/${file.name}`);
    } else {
      // Handle file opening
      toast({
        title: "File Selected",
        description: `Opening ${file.name}...`,
      });
    }
  };

  const handleUpload = () => {
    toast({
      title: "Upload",
      description: "File upload functionality would be implemented here.",
    });
  };

  const handleCreateFolder = () => {
    toast({
      title: "Create Folder",
      description: "New folder creation would be implemented here.",
    });
  };

  const filteredFiles = files || [];

  return (
    <Card className="shadow-material-2 h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <FolderOpen className="h-5 w-5 mr-2" />
            File Manager
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            data-testid="button-close-file-manager"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleUpload}
              data-testid="button-upload-file"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCreateFolder}
              data-testid="button-create-folder"
            >
              <FolderPlus className="h-4 w-4 mr-2" />
              New Folder
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-64"
                data-testid="input-file-search"
              />
            </div>
            <div className="flex border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                data-testid="button-grid-view"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                data-testid="button-list-view"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="mb-4">
          <nav className="flex" data-testid="file-breadcrumb">
            <span className="text-sm text-gray-500">
              Current location: <span className="font-medium">{currentFolder}</span>
            </span>
          </nav>
        </div>

        {/* File Grid/List */}
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading files...</p>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FolderOpen className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p data-testid="text-no-files">No files found</p>
            <p className="text-sm">Upload files or create folders to get started</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-primary cursor-pointer text-center transition-colors group"
                onClick={() => handleFileClick(file)}
                data-testid={`file-item-${file.id}`}
              >
                <div className="mb-2">
                  {getFileIcon(file)}
                </div>
                <p className="text-sm font-medium truncate" data-testid={`file-name-${file.id}`}>
                  {file.name}
                </p>
                {file.size && (
                  <p className="text-xs text-gray-500" data-testid={`file-size-${file.id}`}>
                    {formatFileSize(file.size)}
                  </p>
                )}
                {file.type === 'folder' && (
                  <Badge variant="secondary" className="text-xs mt-1">
                    Folder
                  </Badge>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity mt-2"
                      onClick={(e) => e.stopPropagation()}
                      data-testid={`file-menu-${file.id}`}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem data-testid={`download-${file.id}`}>
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600" data-testid={`delete-${file.id}`}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg hover:border-primary cursor-pointer transition-colors group"
                onClick={() => handleFileClick(file)}
                data-testid={`file-row-${file.id}`}
              >
                {getFileIcon(file)}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate" data-testid={`file-name-${file.id}`}>
                    {file.name}
                  </p>
                  <p className="text-sm text-gray-500" data-testid={`file-modified-${file.id}`}>
                    Modified {new Date(file.modifiedAt).toLocaleDateString()}
                  </p>
                </div>
                {file.size && (
                  <div className="text-sm text-gray-500" data-testid={`file-size-${file.id}`}>
                    {formatFileSize(file.size)}
                  </div>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => e.stopPropagation()}
                      data-testid={`file-actions-${file.id}`}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
