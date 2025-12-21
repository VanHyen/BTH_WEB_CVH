export const basicAuth = (req, res, next) => {
    // 1. Lấy header 'Authorization' từ request gửi lên
    const authHeader = req.headers.authorization;

    // 2. Kiểm tra xem header có tồn tại và đúng định dạng "Basic <token>" không
    if (!authHeader || !authHeader.startsWith('Basic ')) {
        return res.status(401).json({ message: 'Missing Authorization Header' });
    }

    // 3. Giải mã token (Token có dạng Base64: "username:password")
    const base64Credentials = authHeader.split(' ')[1]; 
    const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
    
    // 4. Tách username và password
    const [username, password] = credentials.split(':');

    // 5. KIỂM TRA ĐĂNG NHẬP (Ví dụ: admin / 123456)
    if (username === 'admin' && password === '123456') {
        next(); // Cho phép đi tiếp
    } else {
        return res.status(401).json({ message: 'Invalid Authentication Credentials' });
    }
};