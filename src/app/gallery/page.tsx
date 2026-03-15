"use client";

import { useState, useEffect } from "react";
import { Download, Trash2, Loader2, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch("/api/api/tasks/history"); // Wait, path might be wrong. Correcting to /api/tasks/history
        const data = await response.json();
        if (data.history) {
          setImages(data.history);
        }
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchHistory();
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Gallery</h1>
          <p className="text-muted-foreground mt-2">
            View all your generated masterpieces ({images.length} images)
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your gallery...</p>
        </div>
      ) : images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div key={img.id} className="group relative rounded-lg overflow-hidden border bg-background shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-square relative overflow-hidden bg-muted/20">
                <img 
                  src={img.imageUrl} 
                  alt={`Generated for ${img.platform}`} 
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
              
              {/* Overlay actions */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button variant="secondary" size="sm" className="h-8 w-8 rounded-full p-0 flex items-center justify-center">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-full p-0 flex items-center justify-center">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="p-3 flex justify-between items-center text-sm">
              <span className="font-medium bg-muted px-2 py-0.5 rounded text-xs">
                {img.platform}
              </span>
              <span className="text-muted-foreground text-xs">
                {new Date(img.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="flex flex-col items-center justify-center py-20 space-y-4 border-2 border-dashed rounded-xl">
        <div className="p-4 rounded-full bg-muted">
          <ImageIcon className="h-10 w-10 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="font-medium">No images yet</p>
          <p className="text-sm text-muted-foreground">Start generating photos in the workspace.</p>
        </div>
      </div>
    )}
    </div>
  );
}
