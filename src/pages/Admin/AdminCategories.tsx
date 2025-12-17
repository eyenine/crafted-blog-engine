import { useState } from "react";
import { mockCategories, Category } from "@/data/mockData";
import { Trash2, Edit, Plus, X, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [newCategory, setNewCategory] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const { toast } = useToast();

  const handleAdd = () => {
    if (!newCategory.trim()) {
      toast({
        title: "Error",
        description: "Please enter a category name.",
        variant: "destructive",
      });
      return;
    }

    const newCat: Category = {
      id: Date.now(),
      name: newCategory,
      slug: newCategory.toLowerCase().replace(/\s+/g, "-"),
      postCount: 0,
    };

    setCategories([...categories, newCat]);
    setNewCategory("");
    toast({
      title: "Category created",
      description: `"${newCategory}" has been added.`,
    });
  };

  const handleDelete = (id: number) => {
    const category = categories.find((c) => c.id === id);
    if (category?.postCount && category.postCount > 0) {
      toast({
        title: "Cannot delete",
        description: "This category has posts associated with it.",
        variant: "destructive",
      });
      return;
    }

    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((c) => c.id !== id));
      toast({
        title: "Category deleted",
        description: "The category has been removed.",
      });
    }
  };

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setEditName(category.name);
  };

  const saveEdit = () => {
    if (!editName.trim()) {
      toast({
        title: "Error",
        description: "Category name cannot be empty.",
        variant: "destructive",
      });
      return;
    }

    setCategories(
      categories.map((c) =>
        c.id === editingId
          ? { ...c, name: editName, slug: editName.toLowerCase().replace(/\s+/g, "-") }
          : c
      )
    );
    setEditingId(null);
    setEditName("");
    toast({
      title: "Category updated",
      description: "The category has been renamed.",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-semibold text-foreground">Categories</h2>
        <p className="text-sm text-muted-foreground">{categories.length} categories</p>
      </div>

      {/* Add Category */}
      <div className="card-blog p-4 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="New category name..."
            className="input-blog flex-1"
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
          <button onClick={handleAdd} className="btn-accent gap-2">
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {/* Categories List */}
      <div className="card-blog overflow-hidden">
        <div className="divide-y divide-border">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors"
            >
              {editingId === category.id ? (
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="input-blog flex-1"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit();
                      if (e.key === "Escape") cancelEdit();
                    }}
                  />
                  <button
                    onClick={saveEdit}
                    className="p-2 text-accent hover:bg-accent/10 rounded-lg transition-colors"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="p-2 text-muted-foreground hover:bg-secondary rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="font-medium text-foreground">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {category.postCount} {category.postCount === 1 ? "post" : "posts"} • /{category.slug}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(category)}
                      className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      title="Delete"
                      disabled={category.postCount > 0}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No categories yet. Create one above.</p>
          </div>
        )}
      </div>
    </div>
  );
}
