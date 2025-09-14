import React from 'react';
import { Crown, TrendingUp, DollarSign, ShoppingCart } from 'lucide-react';


export function TopRestaurants({ topRestaurants, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4 w-1/2"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="h-5 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const getRankIcon = (index) => {
    const iconClass = "h-6 w-6";
    switch (index) {
      case 0: return <Crown className={`${iconClass} text-yellow-500`} />;
      case 1: return <div className={`${iconClass} flex items-center justify-center text-gray-400 font-bold`}>2</div>;
      case 2: return <div className={`${iconClass} flex items-center justify-center text-orange-400 font-bold`}>3</div>;
      default: return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
        <TrendingUp className="h-5 w-5 mr-2 text-blue-500" />
        Top 3 Restaurants by Revenue
      </h3>
      
      {topRestaurants.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No data available for the selected date range
        </div>
      ) : (
        <div className="space-y-4">
          {topRestaurants.map((item, index) => (
            <div 
              key={item.restaurant.id} 
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {getRankIcon(index)}
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.restaurant.name}</h4>
                    <p className="text-sm text-gray-600">{item.restaurant.cuisine} • {item.restaurant.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">${item.total_revenue.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">Total Revenue</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.total_orders}</p>
                    <p className="text-xs text-gray-500">Total Orders</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">${item.average_order_value.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">Avg Order Value</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}