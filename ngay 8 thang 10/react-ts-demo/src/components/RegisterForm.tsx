import React from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addUser, User } from "../api/userApi";
import toast from "react-hot-toast";
import "../App.css";

const RegisterForm: React.FC = () => {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<User>();

  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (data) => {
      toast.success(`Thêm người dùng ${data.name} thành công!`);
      queryClient.invalidateQueries({ queryKey: ["users"] });
      reset();

      // 🔔 Phát sự kiện để UserList nhận được và thêm ngay
      window.dispatchEvent(new CustomEvent("userAdded", { detail: data }));
    },
    onError: () => {
      toast.error("Lỗi khi thêm người dùng!");
    },
  });

  const onSubmit = (data: User) => mutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card">
      <h2>Đăng ký người dùng</h2>

      <input
        {...register("name", { required: "Vui lòng nhập tên" })}
        placeholder="Họ và tên"
      />
      {errors.name && <p className="error">{errors.name.message}</p>}

      <input
        {...register("email", {
          required: "Vui lòng nhập email",
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email không hợp lệ" },
        })}
        placeholder="Email"
      />
      {errors.email && <p className="error">{errors.email.message}</p>}

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Đang gửi..." : "Đăng ký"}
      </button>
    </form>
  );
};

export default RegisterForm;
