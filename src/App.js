import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./App.css";

// Import UI components
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { ScrollArea } from "./components/ui/scroll-area";
import { Separator } from "./components/ui/separator";
import { Alert, AlertDescription } from "./components/ui/alert";
import { Switch } from "./components/ui/switch";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// User Context for managing authentication state
const UserContext = React.createContext();

// Main App Component with Navigation
const App = () => {
  const [user, setUser] = useState({
    isLoggedIn: false,
    name: "Guest User",
    email: "",
    phone: "",
    location: "",
    language: "English"
  });
  
  const [currentTheme, setCurrentTheme] = useState("light");
  const [fontSize, setFontSize] = useState("medium");

  return (
    <UserContext.Provider value={{ user, setUser, currentTheme, setCurrentTheme, fontSize, setFontSize }}>
      <div className={`App theme-${currentTheme} font-${fontSize}`}>
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ask" element={<AskQuestionsPage />} />
            <Route path="/learn" element={<LearnRightsPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </BrowserRouter>
      </div>
    </UserContext.Provider>
  );
};

// Navigation Component
const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = React.useContext(UserContext);
  
  const navItems = [
    { path: "/ask", label: "Ask Questions", icon: "💬", desc: "Get legal help" },
    { path: "/learn", label: "Learn Rights", icon: "📚", desc: "Know your rights" },
    { path: "/documents", label: "Documents", icon: "📄", desc: "Upload & analyze" },
    { path: "/settings", label: "Settings", icon: "⚙️", desc: "Account & preferences" }
  ];
  
  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-lg">
                <span className="text-2xl">⚖️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Legal Helper</h1>
                <p className="text-xs text-blue-200">Get legal help in simple language</p>
              </div>
            </div>
          </div>
          
          {/* User Info */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-white text-sm">Welcome back!</p>
              <p className="text-blue-200 text-xs">{user.name}</p>
            </div>
            {!user.isLoggedIn && (
              <Button 
                onClick={() => navigate("/settings")}
                className="bg-white text-blue-700 hover:bg-blue-50 px-4 py-2 text-sm"
              >
                Login / Sign up
              </Button>
            )}
          </div>
        </div>
        
        {/* Mobile-friendly Tab Navigation */}
        <div className="border-t border-blue-500/20 py-2">
          <div className="flex justify-around md:justify-center md:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center px-3 py-2 rounded-lg transition-all duration-200 ${
                  location.pathname === item.path
                    ? "bg-white/20 text-white"
                    : "text-blue-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="text-lg mb-1">{item.icon}</span>
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Home Page Component
const HomePage = () => {
  const navigate = useNavigate();
  const { user } = React.useContext(UserContext);
  
  const quickActions = [
    {
      icon: "💬",
      title: "Ask Legal Questions",
      description: "Get answers to your legal questions in simple language",
      action: () => navigate("/ask"),
      color: "bg-blue-500",
      popular: true
    },
    {
      icon: "📚",
      title: "Learn Your Rights",
      description: "Understand your basic legal rights as a citizen",
      action: () => navigate("/learn"),
      color: "bg-green-500"
    },
    {
      icon: "📄",
      title: "Check Documents",
      description: "Upload legal documents and get them explained",
      action: () => navigate("/documents"),
      color: "bg-purple-500"
    },
    {
      icon: "🔍",
      title: "Emergency Help",
      description: "Get immediate legal assistance for urgent matters",
      action: () => navigate("/ask"),
      color: "bg-red-500"
    }
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hello! I'm here to help you with 
            <span className="text-yellow-300"> legal questions</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Get answers in simple terms. You can ask me about tenant rights, consumer protection, family issues, or any legal matter. How can I help you today?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate("/ask")} 
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              🗣️ Ask Your Question
            </Button>
            <Button 
              onClick={() => navigate("/learn")} 
              variant="outline" 
              className="border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-blue-900 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200"
            >
              📖 Learn My Rights
            </Button>
          </div>
        </div>
      </div>
      
      {/* Welcome Message */}
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Card className="shadow-lg border-0 bg-gradient-to-r from-green-50 to-blue-50">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <span className="text-3xl">👋</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
                    Hello! I'm here to help you with legal questions in simple terms.
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    You can ask me about tenant rights, consumer protection, family issues, or any legal matter. 
                    I'll explain everything in simple language that you can understand. 
                    {!user.isLoggedIn && " Consider creating an account to save your conversations and get personalized help."}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What can I help you with today?
            </h2>
            <p className="text-xl text-gray-600">
              Choose from these popular options or ask me anything
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card 
                key={index} 
                className="group cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl border-0 shadow-lg relative"
                onClick={action.action}
              >
                {action.popular && (
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <span className="text-3xl">{action.icon}</span>
                  </div>
                  <CardTitle className="text-lg font-bold text-gray-900">
                    {action.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center leading-relaxed">
                    {action.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      {/* Common Questions */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Common Questions People Ask Me
            </h2>
            <p className="text-xl text-gray-600">
              Click on any question to get an instant answer
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "What are my rights as a tenant?",
              "How do I file a consumer complaint?",
              "What should I do if I'm fired unfairly?",
              "How can I get a divorce?",
              "What are my rights during police questioning?",
              "How do I write a legal notice?"
            ].map((question, index) => (
              <Card 
                key={index} 
                className="cursor-pointer hover:shadow-lg transition-shadow duration-200 border border-gray-200"
                onClick={() => navigate("/ask", { state: { question } })}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">❓</span>
                    <p className="text-gray-800 font-medium">{question}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Ask Questions Page
const AskQuestionsPage = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const { user } = React.useContext(UserContext);
  const location = useLocation();
  
  // Pre-fill question if coming from home page
  useEffect(() => {
    if (location.state?.question) {
      setInputMessage(location.state.question);
    }
  }, [location.state]);
  
  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;
    
    const userMessage = inputMessage;
    setInputMessage("");
    setMessages(prev => [...prev, { type: "user", content: userMessage, timestamp: new Date() }]);
    setIsLoading(true);
    
    try {
      const response = await axios.post(`${API}/chat`, {
        session_id: sessionId,
        message: userMessage
      });
      
      setMessages(prev => [...prev, { 
        type: "ai", 
        content: response.data.response, 
        timestamp: new Date(response.data.timestamp)
      }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { 
        type: "error", 
        content: "Sorry, I'm having trouble right now. Please try again in a moment.", 
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Ask Your Legal Questions</h1>
          <p className="text-lg text-gray-600">I'll explain everything in simple language that you can understand</p>
        </div>
        
        <Card className="shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center space-x-2">
              <span>💬</span>
              <span>Chat with Legal Helper</span>
            </CardTitle>
            <CardDescription className="text-blue-100">
              Ask me anything about Indian law - I'm here to help!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-96 p-6">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  <div className="text-6xl mb-4">👋</div>
                  <p className="text-lg mb-4">Hi {user.name}! I'm your legal assistant.</p>
                  <p className="text-sm">Ask me any legal question and I'll help you understand it in simple terms.</p>
                  <div className="mt-6 grid grid-cols-1 gap-3">
                    {[
                      "What are my rights as a tenant?",
                      "How do I file a consumer complaint?",
                      "What should I do if I'm cheated by a shop?"
                    ].map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setInputMessage(suggestion)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-800 p-3 rounded-lg text-sm transition-colors duration-200"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {messages.map((message, index) => (
                <div key={index} className={`mb-4 ${message.type === "user" ? "text-right" : "text-left"}`}>
                  <div className={`inline-block max-w-3xl p-4 rounded-lg ${
                    message.type === "user" 
                      ? "bg-blue-500 text-white" 
                      : message.type === "error"
                      ? "bg-red-100 text-red-800 border border-red-200"
                      : "bg-gray-100 text-gray-900"
                  }`}>
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    <div className={`text-xs mt-2 ${
                      message.type === "user" ? "text-blue-100" : "text-gray-500"
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="text-left mb-4">
                  <div className="inline-block bg-gray-100 p-4 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                      <span className="text-gray-600">I'm thinking about your question...</span>
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>
            
            <Separator />
            
            <div className="p-6">
              <div className="flex space-x-4">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your legal question here..."
                  onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button 
                  onClick={sendMessage} 
                  disabled={!inputMessage.trim() || isLoading}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6"
                >
                  Send
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter to send • I'll explain everything in simple language you can understand
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Learn Rights Page
const LearnRightsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("consumer");
  const [searchQuery, setSearchQuery] = useState("");
  
  const rightsCategories = [
    {
      id: "consumer",
      name: "Consumer Rights",
      icon: "🛒",
      description: "Your rights when buying products or services",
      topics: [
        "Right to get good quality products",
        "Right to return defective items",
        "Right to get refund",
        "How to complain about bad service",
        "What to do if shop cheats you"
      ]
    },
    {
      id: "tenant",
      name: "Tenant Rights",
      icon: "🏠",
      description: "Your rights as a person renting a house",
      topics: [
        "Landlord cannot increase rent suddenly",
        "Right to basic facilities like water, electricity",
        "Landlord cannot enter without permission",
        "How to get security deposit back",
        "What to do if asked to leave suddenly"
      ]
    },
    {
      id: "worker",
      name: "Worker Rights",
      icon: "👷",
      description: "Your rights at workplace",
      topics: [
        "Right to fair wages and timely payment",
        "Right to safe working conditions",
        "Cannot be fired without proper reason",
        "Right to take leave when sick",
        "What to do if not paid salary"
      ]
    },
    {
      id: "woman",
      name: "Women's Rights",
      icon: "👩",
      description: "Special rights and protections for women",
      topics: [
        "Right to work without harassment",
        "Protection from domestic violence",
        "Right to equal pay for equal work",
        "Right to maternity leave",
        "How to file complaint against harassment"
      ]
    },
    {
      id: "police",
      name: "Rights During Police Questioning",
      icon: "👮",
      description: "What police can and cannot do",
      topics: [
        "Police cannot arrest without warrant (in most cases)",
        "Right to know why you are arrested",
        "Right to call lawyer and family",
        "Right to remain silent",
        "Police cannot torture or threaten"
      ]
    }
  ];
  
  const currentCategory = rightsCategories.find(cat => cat.id === selectedCategory);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Learn About Your Rights</h1>
          <p className="text-lg text-gray-600">Know your basic legal rights as a citizen of India</p>
        </div>
        
        {/* Search */}
        <div className="mb-8 max-w-md mx-auto">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for specific rights..."
            className="w-full"
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Categories */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Choose Category</h2>
            <div className="space-y-3">
              {rightsCategories.map((category) => (
                <Card
                  key={category.id}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedCategory === category.id
                      ? "border-green-500 bg-green-50"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{category.icon}</span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{category.name}</h3>
                        <p className="text-sm text-gray-600">{category.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Rights Details */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardTitle className="flex items-center space-x-2">
                  <span>{currentCategory.icon}</span>
                  <span>{currentCategory.name}</span>
                </CardTitle>
                <CardDescription className="text-green-100">
                  {currentCategory.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {currentCategory.topics.map((topic, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-green-100 p-2 rounded-full flex-shrink-0">
                        <span className="text-green-600">✓</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{topic}</p>
                        <Button
                          variant="link"
                          className="text-green-600 hover:text-green-700 p-0 h-auto text-sm"
                          onClick={() => {/* Navigate to ask with this question */}}
                        >
                          Ask me more about this →
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Tip:</strong> If you have specific questions about any of these rights, 
                    feel free to ask me in the "Ask Questions" section. I'll explain everything in detail!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Documents Page
const DocumentsPage = () => {
  const [document, setDocument] = useState({ filename: "", content: "" });
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  
  const analyzeDocument = async () => {
    if (!document.content.trim() || !document.filename.trim() || isLoading) return;
    
    setIsLoading(true);
    setAnalysis("");
    
    try {
      const response = await axios.post(`${API}/document/analyze`, {
        session_id: sessionId,
        filename: document.filename,
        content: document.content
      });
      
      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error("Document analysis error:", error);
      setAnalysis("Sorry, I'm having trouble analyzing your document right now. Please try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const sampleDocuments = [
    "Rental Agreement",
    "Employment Contract",
    "Sales Receipt", 
    "Legal Notice",
    "Insurance Policy"
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Upload & Check Documents</h1>
          <p className="text-lg text-gray-600">I'll read your legal documents and explain them in simple language</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Document Input */}
          <Card className="shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <CardTitle className="flex items-center space-x-2">
                <span>📄</span>
                <span>Upload Your Document</span>
              </CardTitle>
              <CardDescription className="text-purple-100">
                Copy and paste your document text below
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What type of document is this?
                  </label>
                  <Input
                    value={document.filename}
                    onChange={(e) => setDocument(prev => ({...prev, filename: e.target.value}))}
                    placeholder="e.g., Rental Agreement, Job Contract, etc."
                    className="w-full"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sampleDocuments.map((sample, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs"
                        onClick={() => setDocument(prev => ({...prev, filename: sample}))}
                      >
                        {sample}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Copy and paste your document text here
                  </label>
                  <Textarea
                    value={document.content}
                    onChange={(e) => setDocument(prev => ({...prev, content: e.target.value}))}
                    placeholder="Paste your document content here and I'll explain what it means..."
                    className="w-full h-64 resize-none"
                  />
                </div>
                
                <Button 
                  onClick={analyzeDocument}
                  disabled={!document.content.trim() || !document.filename.trim() || isLoading}
                  className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3"
                >
                  {isLoading ? "Analyzing Document..." : "📋 Explain This Document"}
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Analysis Results */}
          <Card className="shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <CardTitle className="flex items-center space-x-2">
                <span>🔍</span>
                <span>Simple Explanation</span>
              </CardTitle>
              <CardDescription className="text-blue-100">
                I'll explain your document in simple language
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <ScrollArea className="h-80">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
                      <p className="text-gray-600">Reading and understanding your document...</p>
                    </div>
                  </div>
                ) : analysis ? (
                  <div className="space-y-4">
                    <Alert>
                      <AlertDescription>
                        <strong>Document Type:</strong> {document.filename}
                      </AlertDescription>
                    </Alert>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold mb-3 text-gray-900">Here's what your document means:</h3>
                      <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                        {analysis}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 h-full flex items-center justify-center">
                    <div>
                      <div className="text-6xl mb-4">📋</div>
                      <p className="text-lg mb-2">Upload a document to get started</p>
                      <p className="text-sm">I'll read it and explain what it means in simple language</p>
                    </div>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Settings Page
const SettingsPage = () => {
  const { user, setUser, currentTheme, setCurrentTheme, fontSize, setFontSize } = React.useContext(UserContext);
  const [activeTab, setActiveTab] = useState("login");
  
  const handleLogin = (method) => {
    // Simulate login - in real app, this would integrate with actual auth
    setUser(prev => ({
      ...prev,
      isLoggedIn: true,
      name: method === "google" ? "John Doe" : "User123",
      email: method === "google" ? "john@example.com" : ""
    }));
  };
  
  const handleLogout = () => {
    setUser({
      isLoggedIn: false,
      name: "Guest User",
      email: "",
      phone: "",
      location: "",
      language: "English"
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
          <p className="text-lg text-gray-600">Manage your account and preferences</p>
        </div>
        
        <Card className="shadow-xl border-0">
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="login">Login / Register</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="appearance">Theme & Appearance</TabsTrigger>
              </TabsList>
              
              {/* Login/Register Tab */}
              <TabsContent value="login" className="p-6">
                {!user.isLoggedIn ? (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">Login or Create Account</h2>
                      <p className="text-gray-600 mb-6">
                        Create an account to save your conversations and get personalized help
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <Button
                        onClick={() => handleLogin("google")}
                        className="w-full bg-red-500 hover:bg-red-600 text-white py-3 flex items-center justify-center space-x-2"
                      >
                        <span>🔴</span>
                        <span>Login with Google</span>
                      </Button>
                      
                      <Button
                        onClick={() => handleLogin("phone")}
                        variant="outline"
                        className="w-full py-3 flex items-center justify-center space-x-2"
                      >
                        <span>📱</span>
                        <span>Login with Phone Number</span>
                      </Button>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-blue-900 mb-2">Benefits of creating an account:</h3>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• Save your chat history</li>
                        <li>• Get personalized legal advice</li>
                        <li>• Access your documents anytime</li>
                        <li>• Get updates on your legal matters</li>
                      </ul>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-500">
                        Don't want to create an account? You can continue as a guest user.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <span className="text-2xl">✅</span>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">You're logged in!</h2>
                      <p className="text-gray-600">Welcome {user.name}</p>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-green-900 mb-2">Account Benefits Active:</h3>
                      <ul className="text-sm text-green-800 space-y-1">
                        <li>✓ Chat history is being saved</li>
                        <li>✓ Personalized legal advice available</li>
                        <li>✓ Document storage enabled</li>
                        <li>✓ Legal updates notifications on</li>
                      </ul>
                    </div>
                    
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      className="w-full text-red-600 border-red-200 hover:bg-red-50"
                    >
                      Logout
                    </Button>
                  </div>
                )}
              </TabsContent>
              
              {/* Profile Tab */}
              <TabsContent value="profile" className="p-6">
                {user.isLoggedIn ? (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Profile</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <Input 
                          value={user.name} 
                          onChange={(e) => setUser(prev => ({...prev, name: e.target.value}))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <Input 
                          value={user.email} 
                          onChange={(e) => setUser(prev => ({...prev, email: e.target.value}))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <Input 
                          value={user.phone} 
                          onChange={(e) => setUser(prev => ({...prev, phone: e.target.value}))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location (City, State)</label>
                        <Input 
                          value={user.location} 
                          onChange={(e) => setUser(prev => ({...prev, location: e.target.value}))}
                          placeholder="e.g., Mumbai, Maharashtra"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Language</label>
                        <select 
                          value={user.language}
                          onChange={(e) => setUser(prev => ({...prev, language: e.target.value}))}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        >
                          <option value="English">English</option>
                          <option value="Hindi">Hindi</option>
                          <option value="Bengali">Bengali</option>
                          <option value="Telugu">Telugu</option>
                          <option value="Tamil">Tamil</option>
                        </select>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                      Save Profile Changes
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">👤</div>
                    <p className="text-lg text-gray-600 mb-4">Please login to edit your profile</p>
                    <Button onClick={() => setActiveTab("login")} className="bg-blue-500 hover:bg-blue-600 text-white">
                      Go to Login
                    </Button>
                  </div>
                )}
              </TabsContent>
              
              {/* Theme & Appearance Tab */}
              <TabsContent value="appearance" className="p-6">
                <div className="space-y-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Theme & Appearance</h2>
                  
                  {/* Theme Selection */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Theme</h3>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: "light", name: "Light", colors: ["bg-white", "bg-gray-100", "bg-blue-500"] },
                        { id: "dark", name: "Dark", colors: ["bg-gray-900", "bg-gray-700", "bg-blue-400"] },
                        { id: "blue", name: "Blue", colors: ["bg-blue-50", "bg-blue-100", "bg-blue-600"] }
                      ].map((theme) => (
                        <Card
                          key={theme.id}
                          className={`cursor-pointer transition-all duration-200 ${
                            currentTheme === theme.id ? "ring-2 ring-blue-500" : "hover:shadow-md"
                          }`}
                          onClick={() => setCurrentTheme(theme.id)}
                        >
                          <CardContent className="p-4 text-center">
                            <div className="flex space-x-1 mb-2 justify-center">
                              {theme.colors.map((color, index) => (
                                <div key={index} className={`w-6 h-6 rounded ${color}`}></div>
                              ))}
                            </div>
                            <p className="font-medium">{theme.name}</p>
                            {currentTheme === theme.id && (
                              <p className="text-xs text-blue-600 mt-1">Currently Active</p>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  
                  {/* Font Size */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Font Size</h3>
                    <div className="space-y-3">
                      {[
                        { id: "small", name: "Small", size: "text-sm" },
                        { id: "medium", name: "Medium", size: "text-base" },
                        { id: "large", name: "Large", size: "text-lg" },
                        { id: "xlarge", name: "Extra Large", size: "text-xl" }
                      ].map((size) => (
                        <div key={size.id} className="flex items-center space-x-3">
                          <input
                            type="radio"
                            id={size.id}
                            name="fontSize"
                            checked={fontSize === size.id}
                            onChange={() => setFontSize(size.id)}
                            className="w-4 h-4 text-blue-600"
                          />
                          <label htmlFor={size.id} className={`${size.size} cursor-pointer`}>
                            {size.name} - Sample text in this size
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Language */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Interface Language</h3>
                    <select 
                      value={user.language}
                      onChange={(e) => setUser(prev => ({...prev, language: e.target.value}))}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">हिंदी (Hindi)</option>
                      <option value="Bengali">বাংলা (Bengali)</option>
                      <option value="Telugu">తెలుగు (Telugu)</option>
                      <option value="Tamil">தமிழ் (Tamil)</option>
                    </select>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default App;