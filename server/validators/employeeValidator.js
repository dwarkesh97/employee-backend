export const employeeCreateValidator = (req, res, next) => {
  const {
    fullName,
    email,
    phoneNumber,
    department,
    designation,
    salary,
    address,
    status,
  } = req.body;

  if (!fullName || !email || !phoneNumber || !department || !designation || !salary || !address) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'All required employee fields must be provided',
    });
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Invalid email format',
    });
  }

  if (!/^[0-9]{10,15}$/.test(String(phoneNumber))) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Phone number must be 10 to 15 digits',
    });
  }

  if (Number.isNaN(Number(salary)) || Number(salary) < 0) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Salary must be a valid non-negative number',
    });
  }

  if (status && !['Active', 'Inactive'].includes(status)) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Status must be Active or Inactive',
    });
  }

  next();
};

export const employeeUpdateValidator = (req, res, next) => {
  const { email, phoneNumber, salary, status } = req.body;

  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Invalid email format',
    });
  }

  if (phoneNumber && !/^[0-9]{10,15}$/.test(String(phoneNumber))) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Phone number must be 10 to 15 digits',
    });
  }

  if (salary && (Number.isNaN(Number(salary)) || Number(salary) < 0)) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Salary must be a valid non-negative number',
    });
  }

  if (status && !['Active', 'Inactive'].includes(status)) {
    return res.status(400).json({
      success: false,
      status: 'fail',
      message: 'Status must be Active or Inactive',
    });
  }

  next();
};