'use client';

import {
  Play,
  Share2,
  Download,
  Upload,
  Settings,
  User,
  LogOut,
  Smartphone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UCoderLogo } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';

export default function AppHeader() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar-1');
  const { toast } = useToast();

  const handleActionClick = (actionName: string) => {
    toast({
      title: 'Action Triggered',
      description: `${actionName} process started. This is a mock action.`,
    });
  };

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2 font-semibold">
        <UCoderLogo className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-headline">U Coder</h1>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                size="sm"
                className="bg-green-500 hover:bg-green-600 text-white"
                onClick={() => handleActionClick('Run Application')}
              >
                <Play className="mr-2 h-4 w-4" />
                Run
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Compile and run the application</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" onClick={() => handleActionClick('Remote Test')}>
                <Share2 className="mr-2 h-4 w-4" />
                Share Test
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Generate a shareable link for remote testing</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
               <Button variant="outline" size="icon" className="h-9 w-9 lg:hidden" onClick={() => handleActionClick('Toggle Preview')}>
                <Smartphone className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Toggle Device Preview</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Export Options</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => handleActionClick('APK Export')}>
              <Download className="mr-2 h-4 w-4" />
              Export APK
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleActionClick('Release APK')}>
              <Upload className="mr-2 h-4 w-4" />
              Build & Release APK
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" />}
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
