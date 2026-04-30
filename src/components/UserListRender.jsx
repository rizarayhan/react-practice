import { memo, useCallback, useMemo, useState } from "react";

const users = [
  {
    id: 1,
    name: "Riza",
  },
  {
    id: 2,
    name: "Rayhan",
  },
  {
    id: 3,
    name: "React",
  },
];

const UserListRender = memo(({ users, onSelect }) => {
  console.log("UserList render");

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
          <button onClick={() => onSelect(user)}>Select</button>
        </li>
      ))}
    </ul>
  );
});

export default function AppUser() {
  const [count, setCount] = useState(0);

  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  const handleSelect = useCallback((user) => {
    console.log("Selected:", user.name);
  }, []);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>Increase</button>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search user"
      />

      <UserListRender users={filteredUsers} onSelect={handleSelect} />
    </div>
  );
}
