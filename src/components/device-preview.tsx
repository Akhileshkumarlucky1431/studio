'use client';

import Image from 'next/image';
import { Smartphone, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function DevicePreview() {
  const previewImage = PlaceHolderImages.find(img => img.id === 'app-preview-1');
  const { toast } = useToast();

  const handleRefresh = () => {
    toast({
      title: 'Preview Refreshed',
      description: 'The device preview has been updated.',
    });
  };

  return (
    <Card className="flex-1 flex flex-col bg-background">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-headline font-medium flex items-center gap-2">
          <Smartphone className="h-5 w-5" />
          Real-Time Test
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4"/>
        </Button>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center p-2">
        <div className="relative w-[300px] h-[650px] bg-black rounded-[40px] border-[10px] border-black shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-black rounded-b-xl z-20"></div>
            {previewImage ? (
                <Image
                src={previewImage.imageUrl}
                alt="App Preview"
                fill
                className="object-cover"
                data-ai-hint={previewImage.imageHint}
                />
            ) : (
                <div className="w-full h-full bg-gray-200"></div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
