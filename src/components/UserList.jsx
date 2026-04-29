import { useEffect, useState } from "react";

const UserList = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);

    const filterData = users.filter(
      (item) =>
        item.name.toLowerCase().includes(value) ||
        item.email.toLowerCase().includes(value),
    );

    setFilteredUsers(filterData);
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilteredUsers(users);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <input type="text" value={searchTerm} onChange={handleSearch} />
      <button onClick={handleReset} disabled={!searchTerm}>
        reset
      </button>

      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      {searchTerm === "" ? (
        <p>Showing {users.length} users </p>
      ) : filteredUsers.length === 0 ? (
        <p>No users found</p>
      ) : (
        <p>Found {filteredUsers.length}</p>
      )}
    </div>
  );
};

export default UserList;
