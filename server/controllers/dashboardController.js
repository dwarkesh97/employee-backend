import Employee from '../models/Employee.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalEmployees = await Employee.countDocuments();

    const activeEmployees = await Employee.countDocuments({ status: 'Active' });
    const inactiveEmployees = await Employee.countDocuments({ status: 'Inactive' });

    const departmentStats = await Employee.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $project: {
          _id: 0,
          department: '$_id',
          count: 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      status: 'success',
      message: 'Dashboard stats fetched successfully',
      data: {
        totalEmployees,
        activeEmployees,
        inactiveEmployees,
        departmentStats,
      },
    });
  } catch (error) {
    next(error);
  }
};