import Employee from '../models/Employee.js';
import cloudinary from '../config/cloudinary.js';

const uploadBufferToCloudinary = (buffer, folder, resourceType = 'image') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
};

const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};

export const createEmployee = async (req, res, next) => {
  try {
    const existingEmployee = await Employee.findOne({ email: req.body.email });
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        status: 'fail',
        message: 'Employee email already exists',
      });
    }

    let profileImage = { url: '', publicId: '' };
    let resumePdf = { url: '', publicId: '' };

    if (req.files?.profileImage?.[0]) {
      const result = await uploadBufferToCloudinary(
        req.files.profileImage[0].buffer,
        'employee-management/profiles',
        'image'
      );
      profileImage = { url: result.secure_url, publicId: result.public_id };
    }

    if (req.files?.resumePdf?.[0]) {
      const result = await uploadBufferToCloudinary(
        req.files.resumePdf[0].buffer,
        'employee-management/resumes',
        'raw'
      );
      resumePdf = { url: result.secure_url, publicId: result.public_id };
    }

    const employee = await Employee.create({
      ...req.body,
      profileImage,
      resumePdf,
    });

    res.status(201).json({
      success: true,
      status: 'success',
      message: 'Employee created successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllEmployees = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      department = '',
      status = '',
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } },
        { designation: { $regex: search, $options: 'i' } },
      ];
    }

    if (department) query.department = department;
    if (status) query.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const employees = await Employee.find(query).sort(sort).skip(skip).limit(Number(limit));
    const totalEmployees = await Employee.countDocuments(query);
    const totalPages = Math.ceil(totalEmployees / Number(limit));

    res.status(200).json({
      success: true,
      status: 'success',
      message: 'Employees fetched successfully',
      pagination: {
        totalEmployees,
        totalPages,
        currentPage: Number(page),
        limit: Number(limit),
      },
      data: employees,
    });
  } catch (error) {
    next(error);
  }
};

export const getSingleEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        status: 'fail',
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      status: 'success',
      message: 'Employee fetched successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const existingEmployee = await Employee.findById(req.params.id);

    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        status: 'fail',
        message: 'Employee not found',
      });
    }

    if (req.files?.profileImage?.[0]) {
      await deleteFromCloudinary(existingEmployee.profileImage?.publicId, 'image');
      const result = await uploadBufferToCloudinary(
        req.files.profileImage[0].buffer,
        'employee-management/profiles',
        'image'
      );
      req.body.profileImage = {
        url: result.secure_url,
        publicId: result.public_id,
      };
    }

    if (req.files?.resumePdf?.[0]) {
      await deleteFromCloudinary(existingEmployee.resumePdf?.publicId, 'raw');
      const result = await uploadBufferToCloudinary(
        req.files.resumePdf[0].buffer,
        'employee-management/resumes',
        'raw'
      );
      req.body.resumePdf = {
        url: result.secure_url,
        publicId: result.public_id,
      };
    }

    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      status: 'success',
      message: 'Employee updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        status: 'fail',
        message: 'Employee not found',
      });
    }

    await deleteFromCloudinary(employee.profileImage?.publicId, 'image');
    await deleteFromCloudinary(employee.resumePdf?.publicId, 'raw');

    await Employee.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      status: 'success',
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};