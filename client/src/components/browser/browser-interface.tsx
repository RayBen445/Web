import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Star, 
  MoreVertical,
  Search,
  Plus,
  X,
  Newspaper,
  Image,
  Video,
  ShoppingCart
} from "lucide-react";

interface SearchResults {
  items?: Array<{
    title: string;
    link: string;
    snippet: string;
  }>;
}

interface BrowserInterfaceProps {
  currentUrl: string;
  onUrlChange: (url: string) => void;
  onSearch: (query: string) => void;
  onBookmark: () => void;
  searchResults?: SearchResults;
  isSearching?: boolean;
}

export default function BrowserInterface({
  currentUrl,
  onUrlChange,
  onSearch,
  onBookmark,
  searchResults,
  isSearching = false,
}: BrowserInterfaceProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [tabs, setTabs] = useState([
    { id: "1", title: "New Tab", url: "https://www.example.com", active: true }
  ]);

  const quickSearchOptions = [
    { name: "News", icon: Newspaper, color: "text-blue-500" },
    { name: "Images", icon: Image, color: "text-green-500" },
    { name: "Videos", icon: Video, color: "text-red-500" },
    { name: "Shopping", icon: ShoppingCart, color: "text-purple-500" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const addTab = () => {
    const newTab = {
      id: Date.now().toString(),
      title: "New Tab",
      url: "about:blank",
      active: false,
    };
    setTabs([...tabs.map(tab => ({ ...tab, active: false })), { ...newTab, active: true }]);
  };

  const closeTab = (tabId: string) => {
    if (tabs.length > 1) {
      const updatedTabs = tabs.filter(tab => tab.id !== tabId);
      setTabs(updatedTabs);
    }
  };

  const setActiveTab = (tabId: string) => {
    setTabs(tabs.map(tab => ({ ...tab, active: tab.id === tabId })));
  };

  return (
    <Card className="shadow-material-2 overflow-hidden">
      {/* Browser Header */}
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" data-testid="browser-control-close"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full" data-testid="browser-control-minimize"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full" data-testid="browser-control-maximize"></div>
          </div>
          <div className="flex-1 flex items-center space-x-2 ml-4">
            <Button 
              variant="ghost" 
              size="sm"
              data-testid="button-browser-back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              data-testid="button-browser-forward"
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              data-testid="button-browser-refresh"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <div className="flex-1 relative">
              <Input
                type="text"
                value={currentUrl}
                onChange={(e) => onUrlChange(e.target.value)}
                className="pr-10"
                data-testid="input-address-bar"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                onClick={onBookmark}
                data-testid="button-bookmark-page"
              >
                <Star className="h-4 w-4" />
              </Button>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              data-testid="button-browser-menu"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Browser Tabs */}
      <div className="bg-gray-100 px-4 border-b border-gray-200">
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`browser-tab ${tab.active ? 'active' : ''} px-4 py-2 text-sm font-medium flex items-center space-x-2 max-w-xs`}
              onClick={() => setActiveTab(tab.id)}
              data-testid={`browser-tab-${tab.id}`}
            >
              <div className="w-4 h-4 bg-gray-400 rounded-sm flex-shrink-0"></div>
              <span className="truncate">{tab.title}</span>
              {tabs.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0 ml-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tab.id);
                  }}
                  data-testid={`button-close-tab-${tab.id}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="p-2"
            onClick={addTab}
            data-testid="button-add-tab"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Browser Content */}
      <CardContent className="p-6 min-h-[500px]">
        {/* Search Interface */}
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <img 
              src="https://files.catbox.moe/kablo5.jpg" 
              alt="Cool Shot Systems Logo" 
              className="h-16 w-auto mx-auto mb-4"
              data-testid="img-search-logo"
            />
            <h2 className="text-2xl font-bold text-gray-900 mb-2" data-testid="text-search-title">
              PAIR Search
            </h2>
            <p className="text-gray-600" data-testid="text-search-subtitle">
              Powered by Cool Shot Systems
            </p>
          </div>
          
          <form onSubmit={handleSearch} className="relative mb-6">
            <Input
              type="text"
              placeholder="Search the web..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-lg py-3 pr-12 rounded-full shadow-material-1"
              data-testid="input-search-query"
            />
            <Button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 rounded-full"
              disabled={isSearching}
              data-testid="button-search-submit"
            >
              <Search className="h-4 w-4" />
            </Button>
          </form>

          {/* Quick Search Suggestions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {quickSearchOptions.map((option) => (
              <Button
                key={option.name}
                variant="ghost"
                className="p-3 bg-gray-50 hover:bg-gray-100 text-center transition-colors flex-col h-auto"
                data-testid={`quick-search-${option.name.toLowerCase()}`}
              >
                <option.icon className={`${option.color} h-6 w-6 mb-2`} />
                <span className="text-sm font-medium">{option.name}</span>
              </Button>
            ))}
          </div>

          {/* Search Results */}
          {isSearching && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-gray-600" data-testid="text-searching">Searching...</p>
            </div>
          )}

          {searchResults && searchResults.items && searchResults.items.length > 0 && (
            <div className="bg-white rounded-lg shadow-material-1 p-4 mb-8">
              <h3 className="font-bold text-gray-900 mb-4" data-testid="text-search-results-title">
                Search Results
              </h3>
              <div className="space-y-4">
                {searchResults.items.slice(0, 5).map((result, index) => (
                  <div 
                    key={index} 
                    className="border-b border-gray-100 pb-3 last:border-0"
                    data-testid={`search-result-${index}`}
                  >
                    <a 
                      href={result.link} 
                      className="text-blue-600 hover:underline font-medium"
                      data-testid={`search-result-link-${index}`}
                    >
                      {result.title}
                    </a>
                    <p className="text-sm text-gray-600 mt-1" data-testid={`search-result-snippet-${index}`}>
                      {result.snippet}
                    </p>
                    <p className="text-xs text-green-600 mt-1" data-testid={`search-result-url-${index}`}>
                      {result.link}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Searches */}
          <div className="bg-white rounded-lg shadow-material-1 p-4">
            <h3 className="font-bold text-gray-900 mb-3" data-testid="text-recent-searches-title">
              Recent Searches
            </h3>
            <div className="space-y-2">
              {[
                "React best practices",
                "JavaScript tutorials", 
                "Web design trends 2024"
              ].map((search, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                  onClick={() => setSearchQuery(search)}
                  data-testid={`recent-search-${index}`}
                >
                  <Search className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{search}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
