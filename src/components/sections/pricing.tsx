import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free Trial',
    price: '$0',
    description: 'Perfect for trying out the AI',
    features: [
      '20 FREE welcome points',
      'Generate up to 2 HD images',
      'Standard AI models',
      'Basic history storage',
    ],
    cta: 'Try for Free',
    href: '/auth/signup',
    popular: false,
  },
  {
    name: 'Growth Pack',
    price: '$10',
    period: '/ 200 Points',
    description: 'Most popular for small merchants',
    features: [
      '200 AI Generation Points',
      'Generate 20 high-quality images',
      'Priority AI processing',
      'Premium background templates',
      'Commercial use license',
    ],
    cta: 'Buy Pack',
    href: '/auth/signup',
    popular: true,
  },
  {
    name: 'Pro Subscription',
    price: '$49',
    period: '/ month',
    description: 'For power users and studios',
    features: [
      '1,500 points per month',
      'Generate 150+ images',
      'Batch generation support',
      'Dedicated API access',
      '24/7 Priority support',
    ],
    cta: 'Subscribe Now',
    href: '/auth/signup',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Simple Pricing
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Start for free, upgrade when you need to.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${
                plan.popular
                  ? 'border-primary-500 shadow-lg shadow-primary-500/10 scale-105'
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-4 py-1 text-xs font-semibold text-white">
                  Popular
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-slate-500 dark:text-slate-400">
                      {plan.period}
                    </span>
                  )}
                </div>
                <ul className="space-y-3 text-left">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href={plan.href} className="w-full">
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
