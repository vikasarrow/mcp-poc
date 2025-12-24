"use client";
import { useState, useEffect } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Eye, EyeOff, Copy, Check } from "lucide-react";
import { toast } from "sonner";

const AUTH_TOKEN_KEY = "tower360_auth_token";

export function AuthTokenInput() {
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem(AUTH_TOKEN_KEY);
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // Save token to localStorage and sync with API
  const handleSaveToken = async () => {
    if (!token.trim()) return;
    
    setSaving(true);
    try {
      // Save to localStorage
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      
      // Sync with API for MCP server access
      const response = await fetch("/api/auth-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      
      if (response.ok) {
        toast.success("Authorization token saved successfully");
      } else {
        throw new Error("Failed to sync with server");
      }
    } catch (error) {
      toast.error("Failed to save token");
      console.error("Token save error:", error);
    } finally {
      setSaving(false);
    }
  };

  // Copy token to clipboard
  const handleCopyToken = async () => {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      toast.success("Token copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy token");
    }
  };

  // Clear token
  const handleClearToken = async () => {
    setToken("");
    localStorage.removeItem(AUTH_TOKEN_KEY);
    
    try {
      await fetch("/api/auth-token", { method: "DELETE" });
      toast.success("Authorization token cleared");
    } catch (error) {
      toast.error("Failed to clear token from server");
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">Tower360 Authorization Token</CardTitle>
        <p className="text-sm text-muted-foreground">
          Paste your Tower360 authorization token here. This will be used by the OpenAPI MCP server for API calls.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="auth-token">Authorization Token</Label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                id="auth-token"
                type={showToken ? "text" : "password"}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste your authorization token here..."
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowToken(!showToken)}
              >
                {showToken ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
            {token && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyToken}
                className="px-3"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button 
            onClick={handleSaveToken}
            disabled={!token.trim() || saving}
            className="flex-1"
          >
            {saving ? "Saving..." : "Save Token"}
          </Button>
          {token && (
            <Button 
              onClick={handleClearToken}
              variant="outline"
              className="flex-1"
            >
              Clear Token
            </Button>
          )}
        </div>

        {token && (
          <div className="text-xs text-muted-foreground">
            Token length: {token.length} characters
          </div>
        )}
      </CardContent>
    </Card>
  );
} 