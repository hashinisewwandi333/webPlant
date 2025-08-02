import multer from 'multer';
import path from 'path';

// uploads folder තියෙනවා කියලා බලන්න, නැත්තම් තැනගන්
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

export default upload;
