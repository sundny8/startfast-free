import { AIGenerator } from "@/components/workspace/ai-generator";

export const metadata = {
  title: "AI Workspace | StartFast",
  description: "Generate and customize your e-commerce product images instantly.",
};

export default function WorkspacePage() {
  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">AI Product Image Generator</h1>
        <p className="text-muted-foreground">
          Upload your raw product image, select a platform template, and generate high-quality lifestyle images in seconds.
        </p>
      </div>
      
      <div className="mt-8">
        <AIGenerator />
      </div>
    </div>
  );
}
