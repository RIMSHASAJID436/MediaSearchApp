import { useDispatch } from "react-redux";
import { removeCOllection, removeToast } from "../redux/features/collectionSlice";

const Collectioncard = ({ item }) => {
    const dispatch = useDispatch();
    const removeFromCollection = () => {
dispatch(removeCOllection(item.id))
dispatch(removeToast())
    }

    return (
        <div className="relative group rounded-2xl shadow-lg overflow-hidden flex-shrink-0 hover:shadow-2xl transition-shadow duration-300 bg-gray-800">
            {/* Top type tag */}
            <span className="absolute top-3 left-3 bg-white/20 text-white text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm z-10">
                {item.type.toUpperCase()}
            </span>

            {/* Media section with anchor */}
            <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-[180px] md:h-[200px] overflow-hidden"
            >
                {item.type === "photo" && (
                    <img
                        src={item.src}
                        alt={item.title}
                        className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                    />
                )}
                {item.type === "video" && (
                    <video
                        autoPlay
                        loop
                        muted
                        src={item.src}
                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                    />
                )}
                {item.type === "GIF" && (
                    <img
                        src={item.src}
                        alt={item.title}
                        className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                    />
                )}
            </a>

            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex justify-between items-center bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-100">
                <h2 className="text-white text-sm md:text-base font-semibold truncate max-w-[60%]">
                    {item.title || "Untitled"}
                </h2>
                <button
                    onClick={() => {
                        removeFromCollection(item)
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 rounded-lg px-3 py-1 text-xs md:text-sm font-medium text-white shadow-md transition-all duration-300"
                >
                    Remove
                </button>
            </div>
        </div>)
}

export default Collectioncard