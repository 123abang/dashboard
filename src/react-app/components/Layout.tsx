import { ReactNode } from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-0">
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}
