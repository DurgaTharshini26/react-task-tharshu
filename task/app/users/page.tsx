interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  phone: string;
  username: string;
  image: string;
  company: {
    name: string;
    department?: string;
    title?: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}
async function getUsers(): Promise<User[]> {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  const data = await res.json();
  return data.users;
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-purple-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-10">Users List</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            <div className="bg-linear-to-r from-indigo-500 to-purple-500 p-6 flex items-center gap-4">
              <img
                src={user.image}
                alt={user.firstName}
                className="w-16 h-16 rounded-full border-4 border-white"
              />
              <div className="text-white">
                <h2 className="font-semibold text-lg">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-sm opacity-90">{user.company?.name}</p>
              </div>
            </div>
            <div className="p-5 space-y-2">
              <p>
                <span className="font-semibold">Username:</span> {user.username}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {user.email}
              </p>
              <p>
                <span className="font-semibold">Phone:</span> {user.phone}
              </p>
              <p>
                <span className="font-semibold">Age:</span> {user.age}
              </p>
              <p>
                <span className="font-semibold">Gender:</span> {user.gender}
              </p>
              <p>
                <span className="font-semibold">Height:</span> {user.height} cm
              </p>
              <p>
                <span className="font-semibold">Weight:</span> {user.weight} kg
              </p>
              <p className="font-semibold">Address:</p>
              <p className="text-sm text-gray-600">
                {user.address.address}, {user.address.city}, {user.address.state}, {user.address.country} - {user.address.postalCode}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

