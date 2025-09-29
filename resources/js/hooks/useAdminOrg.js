import { useState, useEffect } from "react";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Erreur fetch users :", error);
    } finally {
      setLoading(false);
    }
  };

  // Create
  const createUser = async (user) => {
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      const newUser = await res.json();
      setUsers([...users, newUser]);
    } catch (error) {
      console.error("Erreur création user :", error);
    }
  };

  // Update
  const updateUser = async (id, updatedUser) => {
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });
      const newUser = await res.json();
      setUsers(users.map((u) => (u.id === id ? newUser : u)));
    } catch (error) {
      console.error("Erreur update user :", error);
    }
  };

  // Delete
  const deleteUser = async (id) => {
    try {
      await fetch(`/api/users/${id}`, { method: "DELETE" });
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Erreur suppression user :", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, loading, fetchUsers, createUser, updateUser, deleteUser };
}
