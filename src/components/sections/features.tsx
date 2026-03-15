import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Zap, Image as ImageIcon, Layout, Coins, Rocket, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant AI Generation',
    description: 'Transform raw product photos into professional studio-quality shots using state-of-the-art AI.',
  },
  {
    icon: ImageIcon,
    title: 'Background Replacement',
    description: 'Place your products in realistic, high-conversion scenes tailored for your target audience.',
  },
  {
    icon: Layout,
    title: 'Platform Templates',
    description: 'One-click presets for TEMU, Shopee, Amazon, and more. Perfect aspect ratios every time.',
  },
  {
    icon: Coins,
    title: 'Flexible Credit System',
    description: 'Buy points only when you need them. No expensive photography studio overhead.',
  },
  {
    icon: Rocket,
    title: 'Bulk Export',
    description: 'Generate and download multiple variations of your product images in one go.',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description: 'Upload photos directly from your warehouse using your phone and get results instantly.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Everything You Need
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            All the features you need to build your SaaS, pre-configured and ready to go.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
