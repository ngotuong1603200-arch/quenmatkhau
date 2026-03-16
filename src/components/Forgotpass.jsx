import React from 'react';
import './ForgotPass.css';

const ForgotPass = () => {
  return (
    <div className="forgot-container">
      <div className="forgot-card">
        
        {/* Cột bên trái: Banner & Logo */}
        <div className="left-panel">
          <div className="promo-text">
            <p>Đặt Hàng Nhanh Chóng</p>
            <p>Với 1 Nút Bấm !</p>
          </div>
          
          {/* Thay phần logo-placeholder này bằng thẻ <img> nếu bạn có file ảnh thật */}
          <div className="logo-placeholder">
            <div className="logo-circle">
              <span className="logo-title">KFT</span>
              <span className="logo-subtitle">THỨC ĂN NHANH<br/>GIAO HÀNG</span>
            </div>
          </div>
        </div>

        {/* Cột bên phải: Form quên mật khẩu */}
        <div className="right-panel">
          <h2>Quên mật khẩu ?</h2>
          <p className="description">
            Điền email gắn với tài khoản của bạn để<br />
            nhận đường dẫn thay đổi mật khẩu
          </p>

          <div className="input-group">
            <input type="email" placeholder="email :" />
          </div>

          <button className="continue-btn">Tiếp Tục</button>

          {/* Text hiển thị chính xác theo yêu cầu/hình ảnh */}
          <a href="/login" className="back-link">Quay lại trang đăng</a>
        </div>

      </div>
    </div>
  );
};

export default ForgotPass;