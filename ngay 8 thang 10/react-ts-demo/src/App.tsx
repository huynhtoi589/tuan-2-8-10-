import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RegisterForm from "./components/RegisterForm";
import UserList from "./components/UserList";
import { Toaster } from "react-hot-toast";
import "./App.css";

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="container">
        <h1>React TypeScript + Hook Form + TanStack Query</h1>
        <RegisterForm />
        <UserList />
        <Toaster position="top-right" />
      </div>
    </QueryClientProvider>
  );
};

export default App;
