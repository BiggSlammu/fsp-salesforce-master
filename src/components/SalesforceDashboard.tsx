import React from 'react';
import { 
  Search,
  Plus,
  Bell,
  Settings,
  RefreshCw,
  Calendar,
  MoreHorizontal,
  Users,
  TrendingUp,
  Target,
  ChevronDown,
  ChevronRight,
  BarChart3,
  FileText,
  Package,
  DollarSign,
  Layers,
  UserCheck,
  Star
} from 'lucide-react';

// Dashboard Header Component
const DashboardHeader: React.FC = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2">
      {/* Top nav bar */}
      <div className="flex justify-between items-center mb-2">
        <div className="text-xs text-gray-600">
          Sandbox: LeadOppPOC | Log out
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..."
              className="pl-10 pr-4 py-1 border border-gray-300 rounded-md text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="p-1 hover:bg-gray-100 rounded">
            <Plus className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded">
            <Bell className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded">
            <Settings className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded">
            <RefreshCw className="w-4 h-4 text-gray-600" />
          </button>
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-medium">U</span>
          </div>
        </div>
      </div>
      
      {/* Main navigation */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-blue-600 text-white rounded flex items-center justify-center text-xs font-bold">9</div>
          <span className="font-medium text-gray-900">CHG ATS</span>
        </div>
        
        <nav className="flex items-center space-x-6">
          <button className="text-gray-700 hover:text-blue-600 font-medium">Home</button>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Leads</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Accounts</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Opportunities</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Contacts</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Jobs</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Call Lists</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-center space-x-1">
            <button className="text-gray-700 hover:text-blue-600 font-medium">Skills</button>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </nav>
        
        <button className="ml-auto p-1 hover:bg-gray-100 rounded">
          <div className="w-4 h-4 text-gray-600">✏️</div>
        </button>
      </div>
    </div>
  );
};

// Chart Component for visualizations
const BarChart: React.FC<{ data: number[]; labels: string[]; color: string }> = ({ data, labels, color }) => {
  const maxValue = Math.max(...data);
  
  return (
    <div className="flex items-end space-x-2 h-32">
      {data.map((value, index) => (
        <div key={index} className="flex flex-col items-center space-y-1 flex-1">
          <div 
            className={`w-full ${color} rounded-t`}
            style={{ height: `${(value / maxValue) * 120}px` }}
          />
          <span className="text-xs text-gray-500 text-center">{labels[index]}</span>
        </div>
      ))}
    </div>
  );
};

// Dashboard Card Component
const DashboardCard: React.FC<{
  title: string;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}> = ({ title, children, className = "", actions }) => {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg ${className}`}>
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        {actions}
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

// Connect with Customers Card
const ConnectWithCustomersCard: React.FC = () => {
  return (
    <DashboardCard 
      title="Connect with Your Customers"
      actions={
        <button className="text-blue-600 hover:text-blue-800 text-sm">
          View Report
        </button>
      }
    >
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Sales Person Activity</h4>
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>0</span>
            <span>0.2</span>
            <span>0.4</span>
            <span>0.6</span>
            <span>0.8</span>
            <span>1</span>
          </div>
          <div className="relative">
            <div className="bg-gray-100 h-24 rounded flex items-end">
              <div className="bg-blue-600 w-full h-16 rounded"></div>
            </div>
          </div>
          <div className="text-center mt-2">
            <span className="text-xs text-gray-700 font-medium">JB's Psych</span>
            <div className="text-xs text-gray-500">Record Count</div>
          </div>
        </div>
        <div className="text-xs text-gray-500 text-right">
          As of Yesterday at 10:47 AM
        </div>
      </div>
    </DashboardCard>
  );
};

// Manage & Close Deals Card
const ManageCloseDealsCard: React.FC = () => {
  return (
    <DashboardCard 
      title="Manage & Close Deals"
      actions={
        <div className="flex items-center space-x-2">
          <button className="text-blue-600 hover:text-blue-800 text-sm">
            View Report
          </button>
          <RefreshCw className="w-4 h-4 text-gray-400" />
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Team Pipeline</h4>
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>100</span>
            <span className="ml-auto">Type</span>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-gray-600">80</div>
            <div className="text-xs text-gray-600">60</div>
            <div className="text-xs text-gray-600">40</div>
            <div className="text-xs text-gray-600">20</div>
            <div className="text-xs text-gray-600">0</div>
          </div>
          <div className="text-center mt-2">
            <span className="text-xs text-gray-700">August 2025</span>
            <div className="text-xs text-gray-500">Created Date</div>
          </div>
          <div className="flex items-center justify-end mt-2">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-blue-600 rounded"></div>
              <span className="text-xs text-gray-600">New Business</span>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-500 text-right">
          As of Yesterday at 10:47 AM
        </div>
      </div>
    </DashboardCard>
  );
};

// Build Your Pipeline Card
const BuildYourPipelineCard: React.FC = () => {
  return (
    <DashboardCard 
      title="Build Your Pipeline"
      actions={
        <div className="flex items-center space-x-2">
          <button className="text-blue-600 hover:text-blue-800 text-sm">
            View Report
          </button>
          <RefreshCw className="w-4 h-4 text-gray-400" />
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Leads by Source</h4>
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>3</span>
            <span className="ml-auto">Created Month</span>
          </div>
          <div className="flex items-end space-x-4 h-24">
            <div className="flex flex-col items-center space-y-1">
              <div className="bg-blue-600 w-12 h-20 rounded"></div>
              <span className="text-xs text-gray-600">5/1/2025</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <div className="bg-blue-600 w-12 h-12 rounded"></div>
              <span className="text-xs text-gray-600">5/1/2025</span>
            </div>
          </div>
          <div className="text-center mt-2">
            <span className="text-xs text-gray-700">Third Party Website</span>
            <div className="text-xs text-gray-500">Lead Source – Created Month</div>
          </div>
        </div>
        <div className="text-xs text-gray-500 text-right">
          As of Yesterday at 10:47 AM
        </div>
      </div>
    </DashboardCard>
  );
};

// Tasks Card
const TasksCard: React.FC = () => {
  return (
    <DashboardCard 
      title="Today's Tasks"
      actions={
        <MoreHorizontal className="w-4 h-4 text-gray-400" />
      }
      className="h-48"
    >
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-sm text-gray-600 mb-2">
          Nothing due today. Be a go-getter, and check back soon.
        </p>
        <button className="text-blue-600 hover:text-blue-800 text-sm">
          View All
        </button>
      </div>
    </DashboardCard>
  );
};

// Events Card
const EventsCard: React.FC = () => {
  return (
    <DashboardCard 
      title="Today's Events"
      className="h-48"
    >
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-sm text-gray-600 mb-2">
          Looks like you're free and clear the rest of the day.
        </p>
        <button className="text-blue-600 hover:text-blue-800 text-sm">
          View Calendar
        </button>
      </div>
    </DashboardCard>
  );
};

// My Opportunities Card
const MyOpportunitiesCard: React.FC = () => {
  return (
    <DashboardCard 
      title="My Opportunities"
      actions={
        <button className="text-blue-600 hover:text-blue-800 text-sm">
          More
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">👑</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">My Opportunities</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-xs text-gray-500">2 items, sorted by Opportunity Name</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="border-b border-gray-100 pb-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium text-sm">Cardiologist</div>
                <div className="text-xs text-gray-500">Account Name: Lumin Industries</div>
                <div className="text-xs text-gray-500">Close Date: 6/30/2026</div>
                <div className="text-xs text-gray-500">Amount:</div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium text-sm">JB Psych</div>
                <div className="text-xs text-gray-500">Account Name: JB's Psych</div>
                <div className="text-xs text-gray-500">Close Date: 9/1/2025</div>
                <div className="text-xs text-gray-500">Amount:</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
};

// My Leads Card
const MyLeadsCard: React.FC = () => {
  return (
    <DashboardCard 
      title="My Leads"
      actions={
        <button className="text-blue-600 hover:text-blue-800 text-sm">
          More
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
            <Star className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">My Leads</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-xs text-gray-500">2+ items, sorted by Name</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="border-b border-gray-100 pb-3">
            <div className="font-medium text-sm">Bonney</div>
            <div className="text-xs text-gray-500">Email:</div>
            <div className="text-xs text-gray-500">Phone:</div>
            <div className="text-xs text-gray-500">Company: JB's Psych</div>
            <div className="text-xs text-gray-500">Lead Status: Qualifying</div>
            <div className="text-xs text-gray-500">Lead Source:</div>
          </div>
          
          <div>
            <div className="font-medium text-sm">Davidson</div>
            <div className="text-xs text-gray-500">Email:</div>
            <div className="text-xs text-gray-500">Phone:</div>
            <div className="text-xs text-gray-500">Company: Bear University</div>
            <div className="text-xs text-gray-500">Lead Status: Qualifying</div>
            <div className="text-xs text-gray-500">Lead Source:</div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
};

// Recently Viewed Opportunities
const RecentlyViewedOpportunities: React.FC = () => {
  return (
    <DashboardCard title="Recently-Viewed Opportunities (2)">
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">👑</span>
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm text-blue-600">Cardiologist</div>
            <div className="text-xs text-gray-500">Account Name: Lumin Industries</div>
            <div className="text-xs text-gray-500">Close Date: 6/30/2026</div>
            <div className="text-xs text-gray-500">Amount:</div>
            <div className="text-xs text-gray-500">Opportunity O...: Jacob Davidson</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">👑</span>
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm text-blue-600">JB Psych</div>
            <div className="text-xs text-gray-500">Account Name: JB's Psych</div>
            <div className="text-xs text-gray-500">Close Date: 9/1/2025</div>
            <div className="text-xs text-gray-500">Amount:</div>
            <div className="text-xs text-gray-500">Opportunity O...: Jacob Davidson</div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
};

// Recently Viewed Leads
const RecentlyViewedLeads: React.FC = () => {
  return (
    <DashboardCard title="Recently-Viewed Leads (1)">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
          <Star className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <div className="font-medium text-sm text-blue-600">Mr. Bonney</div>
          <div className="text-xs text-gray-500">Company: JB's Psych</div>
          <div className="text-xs text-gray-500">Title:</div>
          <div className="text-xs text-gray-500">Lead:</div>
          <div className="text-xs text-gray-500">Mobile:</div>
          <div className="text-xs text-gray-500">Email:</div>
        </div>
      </div>
    </DashboardCard>
  );
};

// Business Data Management Section
const BusinessDataManagement: React.FC = () => {
  const modules = [
    { name: 'Products', icon: Package, color: 'bg-purple-600' },
    { name: 'Price Books', icon: DollarSign, color: 'bg-green-600' },
    { name: 'Quotes', icon: FileText, color: 'bg-green-600' },
    { name: 'Contracts', icon: FileText, color: 'bg-green-600' },
    { name: 'Orders', icon: Layers, color: 'bg-blue-600' },
    { name: 'Forecasts', icon: TrendingUp, color: 'bg-green-600' }
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <ChevronDown className="w-4 h-4 text-gray-500" />
          <h3 className="font-semibold text-gray-900">Manage Your Business & Data</h3>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-4">
          <ChevronRight className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Sales Operations</span>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          {modules.map((module, index) => (
            <div key={index} className="flex flex-col items-center text-center p-4 hover:bg-gray-50 rounded cursor-pointer">
              <div className={`w-16 h-16 ${module.color} rounded-lg flex items-center justify-center mb-2`}>
                <module.icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">{module.name}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <ChevronRight className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Email</span>
          </div>
        </div>
        
        <div className="mt-2">
          <div className="flex items-center space-x-2">
            <ChevronRight className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Data</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component
export const SalesforceDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <div className="max-w-7xl mx-auto p-6">
        {/* Top row - Main dashboard cards */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <ConnectWithCustomersCard />
          <ManageCloseDealsCard />
          <BuildYourPipelineCard />
        </div>
        
        {/* Middle row - Tasks and Events */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <TasksCard />
          <EventsCard />
        </div>
        
        {/* Bottom section */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="space-y-6">
            <MyOpportunitiesCard />
            <RecentlyViewedOpportunities />
          </div>
          
          <div className="space-y-6">
            <MyLeadsCard />
            <RecentlyViewedLeads />
          </div>
          
          <BusinessDataManagement />
        </div>
      </div>
    </div>
  );
};

export default SalesforceDashboard;