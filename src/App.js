import { useState } from "react";

function App() {
  const [categories, setCategories] = useState(["Casual", "Winter", "Bossy"]);
  const [selectedCategory, setSelectedCategory] = useState("Casual");
  const [closet, setCloset] = useState({
    Casual: [],
    Winter: [],
    Bossy: [],
  });

  const handleUpload = (event) => {
    const files = Array.from(event.target.files);
    const newItems = files.map((file) => ({
      id: Math.random(),
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    setCloset((prev) => ({
      ...prev,
      [selectedCategory]: [...prev[selectedCategory], ...newItems],
    }));
  };

  const handleAddCategory = () => {
    const newName = prompt("Enter a new category name (like 'Party Fits')");
    if (newName && !categories.includes(newName)) {
      setCategories([...categories, newName]);
      setCloset((prev) => ({ ...prev, [newName]: [] }));
      setSelectedCategory(newName);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-4xl font-bold text-center text-pink-600 mb-6">
        👗 My Cute Closet 👠
      </h1>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-white ${
              selectedCategory === cat
                ? "bg-pink-600"
                : "bg-pink-400 hover:bg-pink-500"
            }`}
          >
            {cat}
          </button>
        ))}
        <button
          onClick={handleAddCategory}
          className="px-5 py-2 bg-green-400 text-white rounded-full hover:bg-green-500"
        >
          ➕ Add Category
        </button>
      </div>

      {/* Upload Button */}
      <div className="flex justify-center mb-8">
        <label className="bg-pink-500 text-white px-6 py-3 rounded-full cursor-pointer hover:bg-pink-600">
          Upload Clothes to {selectedCategory}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Clothes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {closet[selectedCategory].length === 0 ? (
          <p className="col-span-full text-center text-gray-500 text-lg">
            No clothes added in <b>{selectedCategory}</b> yet 👚
          </p>
        ) : (
          closet[selectedCategory].map((item) => (
            <div key={item.id} className="bg-white p-3 rounded-xl shadow-md">
              <img
                src={item.url}
                alt={item.name}
                className="rounded-xl w-full h-48 object-cover"
              />
              <p className="text-center text-gray-700 mt-2">{item.name}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
