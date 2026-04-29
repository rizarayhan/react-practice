import { useEffect, useState } from "react";

const UserSearch = () => {
  const [users, setUsers] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [debounceValue, setDebounceValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // debounce input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(inputValue);
    }, 500);

    return () => clearTimeout(handler);
  }, [inputValue]);

  // call api after debounce
  useEffect(() => {
    const fetchApi = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!debounceValue.trim()) {
          setUsers([]);
          setLoading(false);
          return;
        }

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        const filteredData = data.filter((item) =>
          item.name.toLowerCase().includes(debounceValue.toLowerCase()),
        );

        setUsers(filteredData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApi();
  }, [debounceValue]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <input
        type="text"
        placeholder="search user"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <div>
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UserSearch;
