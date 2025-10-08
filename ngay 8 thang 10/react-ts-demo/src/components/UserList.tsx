import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUsers, User } from "../api/userApi";
import "../App.css";

const UserList: React.FC = () => {
  const { data, isLoading, isError, refetch } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const [localUsers, setLocalUsers] = useState<User[]>([]);

  // Lắng nghe event userAdded từ RegisterForm
  useEffect(() => {
    const handleNewUser = (event: CustomEvent<User>) => {
      setLocalUsers((prev) => [event.detail, ...prev]);
    };
    window.addEventListener("userAdded", handleNewUser as EventListener);
    return () => window.removeEventListener("userAdded", handleNewUser as EventListener);
  }, []);

  if (isLoading) return <p className="loading">Đang tải dữ liệu...</p>;
  if (isError) return <p className="error">Không tải được dữ liệu</p>;

  // Gộp danh sách local + API
  const allUsers = [...localUsers, ...(data || [])];

  // ✅ Khi làm mới: gọi lại API và xóa local users
  const handleRefresh = async () => {
    setLocalUsers([]); // Xóa user tạm
    await refetch(); // Gọi lại API
  };

  return (
    <div className="card">
      <h2>Danh sách người dùng</h2>
      <button className="refresh" onClick={handleRefresh}>
        Làm mới
      </button>
      <ul>
        {allUsers.slice(0, 8).map((user, index) => (
          <li key={user.id || index}>
            <strong>{user.name}</strong> <br />
            <small>{user.email}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
