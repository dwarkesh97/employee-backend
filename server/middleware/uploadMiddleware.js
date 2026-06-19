import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (
    file.fieldname === 'profileImage' &&
    ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.mimetype)
  ) {
    cb(null, true);
  } else if (
    file.fieldname === 'resumePdf' &&
    file.mimetype === 'application/pdf'
  ) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export default upload;