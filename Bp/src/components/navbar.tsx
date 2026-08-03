import {
  User,
  CircleUser,
  UserRound,
  UserCircle2,
} from "lucide-react";

const navbar = () => {
  return (
    <div className="flex justify-between items-center p-5 bg-gray-800 text-white shadow-md">
        <input
          type="text"
          placeholder="Search..."
          className="bg-gray-600 text-white placeholder:text-gray-400 border border-gray-500 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 p-2"
        />
        <UserCircle2 className="w-10 h-10" />
    </div>
  )
}

export default navbar