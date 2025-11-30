import { Suspense } from 'react';
import { Card } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SuccessContent } from '@/components/SuccessContent';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 container mx-auto px-4 py-16">
        <Suspense fallback={
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div className="animate-pulse space-y-4">
                <div className="h-16 w-16 bg-muted rounded-full mx-auto" />
                <div className="h-8 bg-muted rounded w-3/4 mx-auto" />
                <div className="h-4 bg-muted rounded w-1/2 mx-auto" />
              </div>
            </Card>
          </div>
        }>
          <SuccessContent />
        </Suspense>
      </div>

      <Footer />
    </div>
  );
}