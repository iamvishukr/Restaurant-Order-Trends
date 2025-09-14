import React from 'react';
import { Calendar, DollarSign, Clock } from 'lucide-react';



export function AnalyticsFiltersComponent({ filters, onFiltersChange }) {
  const updateFilters = (updates) => {
    onFiltersChange({ ...filters, ...updates });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="inline h-4 w-4 mr-1" />
            Start Date
          </label>
          <input
            type="date"
            value={filters.dateRange.start}
            onChange={(e) => updateFilters({
              dateRange: { ...filters.dateRange, start: e.target.value }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="inline h-4 w-4 mr-1" />
            End Date
          </label>
          <input
            type="date"
            value={filters.dateRange.end}
            onChange={(e) => updateFilters({
              dateRange: { ...filters.dateRange, end: e.target.value }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="inline h-4 w-4 mr-1" />
            Min Amount ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={filters.amountRange?.min || ''}
            onChange={(e) => updateFilters({
              amountRange: {
                min: parseFloat(e.target.value) || 0,
                max: filters.amountRange?.max || 1000
              }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="inline h-4 w-4 mr-1" />
            Max Amount ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={filters.amountRange?.max || ''}
            onChange={(e) => updateFilters({
              amountRange: {
                min: filters.amountRange?.min || 0,
                max: parseFloat(e.target.value) || 1000
              }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="inline h-4 w-4 mr-1" />
            Start Hour
          </label>
          <select
            value={filters.hourRange?.start || 0}
            onChange={(e) => updateFilters({
              hourRange: {
                start: parseInt(e.target.value),
                end: filters.hourRange?.end || 23
              }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {Array.from({ length: 24 }, (_, i) => (
              <option key={i} value={i}>
                {i.toString().padStart(2, '0')}:00
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="inline h-4 w-4 mr-1" />
            End Hour
          </label>
          <select
            value={filters.hourRange?.end || 23}
            onChange={(e) => updateFilters({
              hourRange: {
                start: filters.hourRange?.start || 0,
                end: parseInt(e.target.value)
              }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {Array.from({ length: 24 }, (_, i) => (
              <option key={i} value={i}>
                {i.toString().padStart(2, '0')}:00
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}