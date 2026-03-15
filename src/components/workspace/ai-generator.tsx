"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Upload, ImageIcon, Download } from "lucide-react";

export function AIGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGeneratedImage(null);

    try {
      const response = await fetch("/api/tasks/generate", {
        method: "POST",
        body: JSON.stringify({
          imageUrl: "https://placeholder-product.jpg",
          platform: "temu",
          prompt: "Professional studio lighting",
        }),
      });

      const data = await response.json();
      
      if (data.image) {
        setGeneratedImage(data.image);
      }
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar: Parameters */}
      <Card className="lg:col-span-4">
        <CardContent className="pt-6">
          <form onSubmit={handleGenerate} className="space-y-6">
            
            {/* Image Upload Area */}
            <div className="space-y-2">
              <Label>Source Product Image</Label>
              <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors">
                <Upload className="h-8 w-8 mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>

            {/* Platform Selection */}
            <div className="space-y-2">
              <Label>Target Platform</Label>
              <Select defaultValue="temu">
                <SelectTrigger>
                  <SelectValue placeholder="Select platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="temu">TEMU (Standard)</SelectItem>
                  <SelectItem value="shopee">Shopee (Vibrant)</SelectItem>
                  <SelectItem value="lazada">Lazada (Professional)</SelectItem>
                  <SelectItem value="amazon">Amazon (White Background)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Custom Prompt */}
            <div className="space-y-2">
              <Label>Additional Prompt / Environment</Label>
              <Input placeholder="e.g. A pair of shoes floating in water, neon city lights..." className="h-20" />
            </div>

            <Button type="submit" className="w-full" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Image (10 Points)"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Main Area: Result Gallery */}
      <Card className="lg:col-span-8 bg-muted/20 border-border/50">
        <CardContent className="p-6 h-full min-h-[500px] flex flex-col items-center justify-center">
          {isGenerating ? (
            <div className="flex flex-col items-center text-muted-foreground space-y-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p>AI is painting your product. This may take up to 10 seconds...</p>
            </div>
          ) : generatedImage ? (
            <div className="space-y-4 w-full group relative">
              <img 
                src={generatedImage} 
                alt="Generated product" 
                className="w-full max-h-[600px] object-contain rounded-lg border shadow-sm"
              />
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="secondary" size="sm" className="h-8 w-8 p-0 flex items-center justify-center">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
             <div className="flex flex-col items-center text-muted-foreground space-y-4">
              <div className="p-4 rounded-full bg-muted">
                <ImageIcon className="h-8 w-8" />
              </div>
              <p>Your generated masterpieces will appear here</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
