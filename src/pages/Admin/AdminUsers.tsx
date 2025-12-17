import { useState } from "react";
import { mockUsers, User } from "@/data/mockData";
import { Trash2, Shield, ShieldOff, Search, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
      toast({
        title: "User deleted",
        description: "The user has been removed.",
      });
    }
  };

  const toggleRole = (id: number) => {
    setUsers(
      users.map((u) =>
        u.id === id
          ? { ...u, role: u.role === "admin" ? "user" : "admin" }
          : u
      )
    );
    toast({
      title: "Role updated",
      description: "User role has been changed.",
    });
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-accent/10 text-accent";
      case "author":
        return "bg-primary/10 text-primary";
      default:
        return "bg-secondary text-muted-foreground";
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-semibold text-foreground">Users</h2>
        <p className="text-sm text-muted-foreground">{users.length} total users</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-blog pl-12"
        />
      </div>

      {/* Users Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="card-blog p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="font-medium text-foreground">
                    {user.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{user.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {user.email}
                  </p>
                </div>
              </div>
              <span className={`badge ${getRoleBadgeClass(user.role)}`}>
                {user.role}
              </span>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Joined {new Date(user.createdAt).toLocaleDateString()}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleRole(user.id)}
                  className="p-2 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-lg transition-colors"
                  title={user.role === "admin" ? "Remove admin" : "Make admin"}
                >
                  {user.role === "admin" ? (
                    <ShieldOff className="w-4 h-4" />
                  ) : (
                    <Shield className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                  title="Delete user"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="card-blog p-12 text-center">
          <p className="text-muted-foreground">No users found.</p>
        </div>
      )}
    </div>
  );
}
