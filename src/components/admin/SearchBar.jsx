import { Search } from "lucide-react";

function SearchBar({ value, onChange }) {

    return (

        <div className="relative mb-6">

            <Search
                size={20}
                className="absolute left-4 top-3 text-gray-400"
            />

            <input

                type="text"

                placeholder="Buscar usuario..."

                value={value}

                onChange={(e)=>onChange(e.target.value)}

                className="
                    w-full
                    bg-white
                    rounded-2xl
                    border
                    pl-12
                    pr-4
                    py-3
                    shadow-sm
                    focus:outline-none
                    focus:ring-2
                    focus:ring-green-500
                "

            />

        </div>

    );

}

export default SearchBar;