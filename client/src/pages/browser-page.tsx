import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import BrowserInterface from "@/components/browser/browser-interface";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, History, Bookmark, Star, Plus, Trash2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { SearchHistory, Bookmark as BookmarkType } from "@shared/schema";

interface SearchResults {
  items?: Array<{
    title: string;
    link: string;
    snippet: string;
  }>;
}

export default function BrowserPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUrl, setCurrentUrl] = useState("https://www.example.com");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: searchHistory, isLoading: historyLoading } = useQuery<SearchHistory[]>({
    queryKey: ['/api/search-history'],
  });

  const { data: bookmarks, isLoading: bookmarksLoading } = useQuery<BookmarkType[]>({
    queryKey: ['/api/bookmarks'],
  });

  const searchMutation = useMutation({
    mutationFn: async (query: string) => {
      const response = await apiRequest("GET", `/api/search?q=${encodeURIComponent(query)}`);
      return await response.json() as SearchResults;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/search-history'] });
    },
    onError: () => {
      toast({
        title: "Search Failed",
        description: "Unable to perform search. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addBookmarkMutation = useMutation({
    mutationFn: async (bookmark: { title: string; url: string; favicon?: string }) => {
      const response = await apiRequest("POST", "/api/bookmarks", bookmark);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookmarks'] });
      toast({
        title: "Bookmark Added",
        description: "Website has been bookmarked successfully.",
      });
    },
  });

  const deleteBookmarkMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/bookmarks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookmarks'] });
      toast({
        title: "Bookmark Removed",
        description: "Bookmark has been removed successfully.",
      });
    },
  });

  const clearHistoryMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", "/api/search-history");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/search-history'] });
      toast({
        title: "History Cleared",
        description: "Search history has been cleared successfully.",
      });
    },
  });

  const handleSearch = (query: string) => {
    if (query.trim()) {
      searchMutation.mutate(query);
      setSearchQuery(query);
    }
  };

  const handleBookmark = () => {
    addBookmarkMutation.mutate({
      title: "Current Page",
      url: currentUrl,
      favicon: "https://www.google.com/s2/favicons?domain=" + currentUrl,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Browser Interface */}
        <BrowserInterface 
          currentUrl={currentUrl}
          onUrlChange={setCurrentUrl}
          onSearch={handleSearch}
          onBookmark={handleBookmark}
          searchResults={searchMutation.data}
          isSearching={searchMutation.isPending}
        />

        {/* Browser Management Tabs */}
        <div className="mt-8">
          <Tabs defaultValue="bookmarks" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="bookmarks" data-testid="tab-bookmarks">
                <Bookmark className="h-4 w-4 mr-2" />
                Bookmarks
              </TabsTrigger>
              <TabsTrigger value="history" data-testid="tab-history">
                <History className="h-4 w-4 mr-2" />
                Search History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="bookmarks">
              <Card className="shadow-material-1">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Bookmark className="h-5 w-5 mr-2" />
                      Bookmarks
                    </CardTitle>
                    <Button
                      size="sm"
                      onClick={handleBookmark}
                      disabled={addBookmarkMutation.isPending}
                      data-testid="button-add-bookmark"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Current Page
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {bookmarksLoading ? (
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse">
                          <div className="h-16 bg-gray-200 rounded"></div>
                        </div>
                      ))}
                    </div>
                  ) : bookmarks && bookmarks.length > 0 ? (
                    <div className="space-y-3">
                      {bookmarks.map((bookmark) => (
                        <div
                          key={bookmark.id}
                          className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-primary group"
                          data-testid={`bookmark-item-${bookmark.id}`}
                        >
                          <img
                            src={bookmark.favicon || "https://www.google.com/s2/favicons?domain=" + bookmark.url}
                            alt="Favicon"
                            className="w-6 h-6 rounded"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%23999' d='M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z'/%3E%3C/svg%3E";
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate" data-testid={`bookmark-title-${bookmark.id}`}>
                              {bookmark.title}
                            </p>
                            <p className="text-xs text-gray-500 truncate" data-testid={`bookmark-url-${bookmark.id}`}>
                              {bookmark.url}
                            </p>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {bookmark.folder}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => deleteBookmarkMutation.mutate(bookmark.id)}
                            data-testid={`button-delete-bookmark-${bookmark.id}`}
                          >
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Bookmark className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p data-testid="text-no-bookmarks">No bookmarks yet</p>
                      <p className="text-sm">Start browsing and bookmark your favorite sites</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card className="shadow-material-1">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <History className="h-5 w-5 mr-2" />
                      Search History
                    </CardTitle>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => clearHistoryMutation.mutate()}
                      disabled={clearHistoryMutation.isPending}
                      data-testid="button-clear-history"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Clear History
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {historyLoading ? (
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse">
                          <div className="h-12 bg-gray-200 rounded"></div>
                        </div>
                      ))}
                    </div>
                  ) : searchHistory && searchHistory.length > 0 ? (
                    <div className="space-y-3">
                      {searchHistory.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded"
                          data-testid={`history-item-${item.id}`}
                        >
                          <Search className="h-4 w-4 text-gray-400" />
                          <div className="flex-1">
                            <p className="text-sm font-medium" data-testid={`history-query-${item.id}`}>
                              {item.query}
                            </p>
                            <p className="text-xs text-gray-500" data-testid={`history-timestamp-${item.id}`}>
                              {new Date(item.timestamp!).toLocaleString()}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSearch(item.query)}
                            data-testid={`button-repeat-search-${item.id}`}
                          >
                            Search Again
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <History className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p data-testid="text-no-history">No search history yet</p>
                      <p className="text-sm">Your searches will appear here</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
