import { Link } from "react-router";

const UserManagementPage = () => {
  const userPanels = [
    {
      to: "/admin/users/list",
      title: "User List",
      desc: "View all registered users",
      icon: "📋",
    },
    {
      to: "/admin/users/edit",
      title: "Edit User",
      desc: "Modify user details",
      icon: "✏️",
    },
    {
      to: "/admin/users/delete",
      title: "Delete User",
      desc: "Remove a user account",
      icon: "🗑️",
    },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 text-gray-900">
      <div className="w-full max-w-4xl">
        <h1 className="mb-12 text-center text-3xl font-extrabold tracking-tight">
          User Management
        </h1>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {userPanels.map((panel) => (
            <Link
              key={panel.to}
              to={panel.to}
              className="group flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center shadow-md transition-all duration-300 hover:bg-gray-50 hover:shadow-xl"
            >
              <div className="mb-4 text-4xl transition-transform group-hover:scale-110">
                {panel.icon}
              </div>
              <h2 className="mb-2 text-lg font-semibold">{panel.title}</h2>
              <p className="text-sm text-gray-500">{panel.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserManagementPage;
