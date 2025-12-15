interface Album {
  userId: number;
  id: number;
  title: string;
}

async function getAlbums(): Promise<Album[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/albums",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch albums");
  }

  return res.json();
}

const gradients = [
  "from-pink-500 to-rose-400",
  "from-indigo-500 to-purple-500",
  "from-emerald-500 to-teal-400",
  "from-orange-500 to-amber-400",
  "from-sky-500 to-cyan-400",
  "from-violet-500 to-fuchsia-400",
];

export default async function AlbumsPage() {
  const albums = await getAlbums();

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-8">
      <h1 className="text-3xl font-bold text-center mb-10">
        Albums Collection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {albums.map((album, index) => (
          <div
            key={album.id}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300"
          >
            <div
              className={`h-32 bg-linear-to-r ${
                gradients[index % gradients.length]
              } flex items-center justify-center`}
            >
            </div>
            <div className="p-5">
              <span className="inline-block mb-2 px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                Album #{album.id}
              </span>

              <h3 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                {album.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
