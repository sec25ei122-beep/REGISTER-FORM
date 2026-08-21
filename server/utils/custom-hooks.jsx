import React, { useState, useEffect } from 'react';
import { userAPI, registrationAPI } from './api';

// Example: User Management Hook
export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchUsers = async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const response = await userAPI.getAllUsers(page, limit);
      setUsers(response.data.data);
      setPagination({
        page: response.data.page,
        pages: response.data.pages,
        total: response.data.total,
      });
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData) => {
    try {
      const response = await userAPI.createUser(userData);
      setUsers([response.data.data, ...users]);
      return response.data.data;
    } catch (err) {
      throw err;
    }
  };

  const updateUser = async (id, userData) => {
    try {
      const response = await userAPI.updateUser(id, userData);
      setUsers(
        users.map((user) => (user._id === id ? response.data.data : user))
      );
      return response.data.data;
    } catch (err) {
      throw err;
    }
  };

  const deleteUser = async (id) => {
    try {
      await userAPI.deleteUser(id);
      setUsers(users.filter((user) => user._id !== id));
    } catch (err) {
      throw err;
    }
  };

  const searchUsers = async (query) => {
    setLoading(true);
    try {
      const response = await userAPI.searchUsers(query);
      setUsers(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    pagination,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    searchUsers,
  };
};

// Example: Registration Management Hook
export const useRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchRegistrations = async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const response = await registrationAPI.getAllRegistrations(page, limit);
      setRegistrations(response.data.data);
      setPagination({
        page: response.data.page,
        pages: response.data.pages,
        total: response.data.total,
      });
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch registrations');
    } finally {
      setLoading(false);
    }
  };

  const createRegistration = async (registrationData) => {
    try {
      const response = await registrationAPI.createRegistration(
        registrationData
      );
      setRegistrations([response.data.data, ...registrations]);
      return response.data.data;
    } catch (err) {
      throw err;
    }
  };

  const updateRegistration = async (id, registrationData) => {
    try {
      const response = await registrationAPI.updateRegistration(
        id,
        registrationData
      );
      setRegistrations(
        registrations.map((reg) =>
          reg._id === id ? response.data.data : reg
        )
      );
      return response.data.data;
    } catch (err) {
      throw err;
    }
  };

  const deleteRegistration = async (id) => {
    try {
      await registrationAPI.deleteRegistration(id);
      setRegistrations(registrations.filter((reg) => reg._id !== id));
    } catch (err) {
      throw err;
    }
  };

  const getByUserId = async (userId, page = 1, limit = 10) => {
    setLoading(true);
    try {
      const response = await registrationAPI.getRegistrationsByUserId(
        userId,
        page,
        limit
      );
      setRegistrations(response.data.data);
      setPagination({
        page: response.data.page,
        pages: response.data.pages,
        total: response.data.total,
      });
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch registrations');
    } finally {
      setLoading(false);
    }
  };

  const getByStatus = async (status) => {
    setLoading(true);
    try {
      const response = await registrationAPI.getRegistrationsByStatus(status);
      setRegistrations(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch registrations');
    } finally {
      setLoading(false);
    }
  };

  const search = async (q, status, startDate, endDate) => {
    setLoading(true);
    try {
      const response = await registrationAPI.searchRegistrations(
        q,
        status,
        startDate,
        endDate
      );
      setRegistrations(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return {
    registrations,
    loading,
    error,
    pagination,
    fetchRegistrations,
    createRegistration,
    updateRegistration,
    deleteRegistration,
    getByUserId,
    getByStatus,
    search,
  };
};

// Example: Usage in React Component
export const UserListExample = () => {
  const { users, loading, error, fetchUsers } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            {user.firstName} {user.lastName} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};
