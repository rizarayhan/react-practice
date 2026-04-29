import { useEffect, useState } from "react";

const useDebounce = (value, delay) => {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounceValue;
};

const SearchUsers = () => {
  const [inputValue, setInputValue] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debounceValue = useDebounce(inputValue, 500);

  useEffect(() => {
    const fetchApi = async () => {
      setLoading(true);
      setError("");
      try {
        if (!debounceValue.trim()) {
          setUsers([]);
          return;
        }

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!response.ok) {
          throw new Error("Error fetching users data");
        }
        const data = await response.json();

        setUsers(
          data.filter((item) =>
            item.name.toLowerCase().includes(debounceValue.toLowerCase()),
          ),
        );
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, [debounceValue]);

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        placeholder="search user..."
        onChange={(e) => setInputValue(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {users.length === 0 && <p>No users found</p>}
      {users.length > 0 && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchUsers;
