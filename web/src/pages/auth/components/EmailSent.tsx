import { Button } from "antd";
import "./Form.scss";
import { Logo } from "@/components/common/Logo";

const EmailSent = () => {
  return (
    <div className="email-container">
      <div className="logo-container">
        <Logo className="w-fit" />
      </div>
      <h3 className="text-2xl font-semibold mb-3">Kiểm tra email của bạn</h3>
      <p className="">
        Chúng tôi đã gửi 1 email đến địa chỉ email của bạn để xác nhận tạo mới
        tài khoản Expensee.
      </p>
      <p>
        Vui lòng kiểm tra email và bấm vào đường link xác nhận được đính kèm.
      </p>
      <p>Vẫn không nhận được email?</p>
      <Button className="mt-4">Gửi lại email xác minh</Button>
    </div>
  );
};

export default EmailSent;
