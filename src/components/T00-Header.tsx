import { sampleProjects } from "@/data/sampleData";

export const DashboardHeader = () => {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-lg">
              <img 
                src="/logo.svg" 
                alt="Carbon Data" 
                className="h-12 w-auto"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Sustainability Performance Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Track environmental KPIs across all architectural projects
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-gray-500">Total Projects</div>
            <div className="text-2xl font-bold text-green-600">
              {sampleProjects.length}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
