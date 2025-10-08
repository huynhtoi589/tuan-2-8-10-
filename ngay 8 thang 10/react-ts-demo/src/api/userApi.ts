import axios from "axios";

export interface User {
  id?: number;
  name: string;
  email: string;
}

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  return res.data;
};

export const addUser = async (newUser: User): Promise<User> => {
  const res = await axios.post("https://jsonplaceholder.typicode.com/users", newUser);
  return res.data;
};
