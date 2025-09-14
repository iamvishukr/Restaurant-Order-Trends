import { mockRestaurants, mockOrders } from "../data/mockData.js";

// Simulate API delays
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export class ApiService {
  static async getRestaurants(search, sortBy) {
    await delay(300);

    let filtered = [...mockRestaurants];

    if (search) {
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(search.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(search.toLowerCase()) ||
          r.location.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortBy) {
      filtered.sort((a, b) => {
        switch (sortBy) {
          case "name":
            return a.name.localeCompare(b.name);
          case "cuisine":
            return a.cuisine.localeCompare(b.cuisine);
          case "location":
            return a.location.localeCompare(b.location);
          default:
            return 0;
        }
      });
    }

    return filtered;
  }

  static async getOrderTrends(restaurantId, filters) {
    await delay(500);

    const orders = mockOrders.filter((order) => {
      if (order.restaurant_id !== restaurantId) return false;

      const orderDate = new Date(order.order_time);
      const startDate = new Date(filters.dateRange.start);
      const endDate = new Date(filters.dateRange.end);

      if (orderDate < startDate || orderDate > endDate) return false;

      if (filters.amountRange) {
        if (
          order.order_amount < filters.amountRange.min ||
          order.order_amount > filters.amountRange.max
        ) {
          return false;
        }
      }

      if (filters.hourRange) {
        const hour = new Date(order.order_time).getHours();
        if (hour < filters.hourRange.start || hour > filters.hourRange.end) {
          return false;
        }
      }

      return true;
    });

    // Group by date
    const dateGroups = {};
    orders.forEach((order) => {
      const orderDate = new Date(order.order_time).toISOString().split("T")[0];
      if (!dateGroups[orderDate]) {
        dateGroups[orderDate] = [];
      }
      dateGroups[orderDate].push(order);
    });

    // Calculate trends
    return Object.entries(dateGroups)
      .map(([date, dayOrders]) => {
        const revenue = dayOrders.reduce(
          (sum, order) => sum + order.order_amount,
          0
        );
        const averageOrderValue = revenue / dayOrders.length;

        // Calculate peak hour
        const hourCounts = {};
        dayOrders.forEach((order) => {
          const hour = new Date(order.order_time).getHours();
          hourCounts[hour] = (hourCounts[hour] || 0) + 1;
        });

        const peakHour = Object.entries(hourCounts).reduce(
          (peak, [hour, count]) =>
            count > peak.count ? { hour: parseInt(hour), count } : peak,
          { hour: 0, count: 0 }
        ).hour;

        return {
          date,
          orders_count: dayOrders.length,
          revenue: Math.round(revenue * 100) / 100,
          average_order_value: Math.round(averageOrderValue * 100) / 100,
          peak_hour: peakHour,
        };
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  static async getTopRestaurants(filters) {
    await delay(400);

    const orders = mockOrders.filter((order) => {
      const orderDate = new Date(order.order_time);
      const startDate = new Date(filters.dateRange.start);
      const endDate = new Date(filters.dateRange.end);

      return orderDate >= startDate && orderDate <= endDate;
    });

    // Group by restaurant
    const restaurantGroups = {};
    orders.forEach((order) => {
      if (!restaurantGroups[order.restaurant_id]) {
        restaurantGroups[order.restaurant_id] = [];
      }
      restaurantGroups[order.restaurant_id].push(order);
    });

    // Calculate metrics and sort
    const results = Object.entries(restaurantGroups).map(
      ([restaurantId, orders]) => {
        const restaurant = mockRestaurants.find(
          (r) => r.id === parseInt(restaurantId)
        );
        const totalRevenue = orders.reduce(
          (sum, order) => sum + order.order_amount,
          0
        );
        const totalOrders = orders.length;
        const averageOrderValue = totalRevenue / totalOrders;

        return {
          restaurant,
          total_revenue: Math.round(totalRevenue * 100) / 100,
          total_orders: totalOrders,
          average_order_value: Math.round(averageOrderValue * 100) / 100,
        };
      }
    );

    return results
      .sort((a, b) => b.total_revenue - a.total_revenue)
      .slice(0, 3);
  }
}
