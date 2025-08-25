import connectDB from '@/lib/db';
import Task from '@/models/Task';
import { Task as TaskType, CreateTaskData, UpdateTaskData, TaskFilters } from '@/types/task';
import { ApiResponse, PaginatedResponse } from '@/types/api';

export class TaskController {
  static async getAllTasks(
    userId: string,
    filters: TaskFilters = {},
    page: number = 1,
    limit: number = 10
  ): Promise<PaginatedResponse<TaskType>> {
    try {
      await connectDB();

      // Build query
      const query: any = { userId };

      if (filters.status && filters.status !== 'all') {
        query.status = filters.status;
      }

      if (filters.priority && filters.priority !== 'all') {
        query.priority = filters.priority;
      }

      if (filters.category && filters.category !== 'all') {
        query.category = filters.category;
      }

      if (filters.search) {
        query.$or = [
          { title: { $regex: filters.search, $options: 'i' } },
          { description: { $regex: filters.search, $options: 'i' } },
        ];
      }

      // Build sort options
      const sortOptions: any = {};
      if (filters.sortBy) {
        const order = filters.sortOrder === 'desc' ? -1 : 1;
        sortOptions[filters.sortBy] = order;
      } else {
        sortOptions.createdAt = -1; // Default sort by newest
      }

      // Calculate pagination
      const skip = (page - 1) * limit;
      const total = await Task.countDocuments(query);
      const totalPages = Math.ceil(total / limit);

      // Fetch tasks
      const tasks = await Task.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .lean();

      return {
        success: true,
        data: tasks.map((task) => ({
          ...task,
          _id: task._id.toString(),
          userId: task.userId.toString(),
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
      };
    } catch (error: any) {
      console.error('Get tasks error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch tasks',
      };
    }
  }

  static async getTaskById(taskId: string, userId: string): Promise<ApiResponse<TaskType>> {
    try {
      await connectDB();

      const task = await Task.findOne({ _id: taskId, userId }).lean();
      
      if (!task) {
        return {
          success: false,
          error: 'Task not found',
        };
      }

      return {
        success: true,
        data: {
          ...task,
          _id: task._id.toString(),
          userId: task.userId.toString(),
        },
      };
    } catch (error: any) {
      console.error('Get task error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch task',
      };
    }
  }

  static async createTask(userId: string, taskData: CreateTaskData): Promise<ApiResponse<TaskType>> {
    try {
      await connectDB();

      const { title, description, status, priority, category, dueDate } = taskData;

      // Validation
      if (!title || !title.trim()) {
        return {
          success: false,
          error: 'Task title is required',
        };
      }

      // Create new task
      const task = new Task({
        title: title.trim(),
        description: description?.trim(),
        status: status || 'pending',
        priority: priority || 'medium',
        category: category || 'General',
        dueDate,
        userId,
      });

      await task.save();

      return {
        success: true,
        message: 'Task created successfully',
        data: {
          _id: task._id.toString(),
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          category: task.category,
          dueDate: task.dueDate,
          userId: task.userId.toString(),
          createdAt: task.createdAt,
          updatedAt: task.updatedAt,
        },
      };
    } catch (error: any) {
      console.error('Create task error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create task',
      };
    }
  }

  static async updateTask(
    taskId: string,
    userId: string,
    updateData: Partial<CreateTaskData>
  ): Promise<ApiResponse<TaskType>> {
    try {
      await connectDB();

      // Find and update task
      const task = await Task.findOneAndUpdate(
        { _id: taskId, userId },
        { ...updateData },
        { new: true, runValidators: true }
      );

      if (!task) {
        return {
          success: false,
          error: 'Task not found',
        };
      }

      return {
        success: true,
        message: 'Task updated successfully',
        data: {
          _id: task._id.toString(),
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          category: task.category,
          dueDate: task.dueDate,
          userId: task.userId.toString(),
          createdAt: task.createdAt,
          updatedAt: task.updatedAt,
        },
      };
    } catch (error: any) {
      console.error('Update task error:', error);
      return {
        success: false,
        error: error.message || 'Failed to update task',
      };
    }
  }

  static async deleteTask(taskId: string, userId: string): Promise<ApiResponse> {
    try {
      await connectDB();

      const task = await Task.findOneAndDelete({ _id: taskId, userId });

      if (!task) {
        return {
          success: false,
          error: 'Task not found',
        };
      }

      return {
        success: true,
        message: 'Task deleted successfully',
      };
    } catch (error: any) {
      console.error('Delete task error:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete task',
      };
    }
  }

  static async getTaskStats(userId: string): Promise<ApiResponse> {
    try {
      await connectDB();

      const stats = await Task.aggregate([
        { $match: { userId: userId } },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ]);

      const priorityStats = await Task.aggregate([
        { $match: { userId: userId } },
        {
          $group: {
            _id: '$priority',
            count: { $sum: 1 },
          },
        },
      ]);

      const categoryStats = await Task.aggregate([
        { $match: { userId: userId } },
        {
          $group: {
            _id: '$category',
            count: { $sum: 1 },
          },
        },
      ]);

      // Format stats
      const statusCounts = { pending: 0, 'in-progress': 0, completed: 0 };
      stats.forEach(stat => {
        statusCounts[stat._id as keyof typeof statusCounts] = stat.count;
      });

      const priorityCounts = { low: 0, medium: 0, high: 0 };
      priorityStats.forEach(stat => {
        priorityCounts[stat._id as keyof typeof priorityCounts] = stat.count;
      });

      const categories = categoryStats.map(stat => ({
        name: stat._id,
        count: stat.count,
      }));

      return {
        success: true,
        data: {
          status: statusCounts,
          priority: priorityCounts,
          categories,
          total: Object.values(statusCounts).reduce((a, b) => a + b, 0),
        },
      };
    } catch (error: any) {
      console.error('Get task stats error:', error);
      return {
        success: false,
        error: error.message || 'Failed to get task statistics',
      };
    }
  }
}
