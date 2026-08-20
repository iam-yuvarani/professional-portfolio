import { useState } from "react";
import "./DeveloperSearch.css";

function DeveloperSearch() {
    const [search, setSearch] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim() === "") return;

        console.log("Searching for:", search);
    };

    return (
        <section className="developer-search">

            {/* =========================
                HEADING
            ========================= */}

            <div className="developer-search-heading">
                <h4>
                  Let’s Turn Ideas Into Reality...
                </h4>
            </div>


            {/* =========================
                SEARCH BAR
            ========================= */}

            <form
                className="developer-search-form"
                onSubmit={handleSearch}
            >

                <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    placeholder="Enter your vision..."
                />

                <button type="submit">
                    <span>⌕</span>
                </button>

            </form>


            {/* =========================
                BOTTOM CONTENT
            ========================= */}

            <div className="developer-search-bottom">

                <p>
                    Got an idea?
                    <button
                        type="button"
                        onClick={() =>
                            document
                                .getElementById("contact")
                                ?.scrollIntoView({
                                    behavior: "smooth",
                                })
                        }
                    >
                       Let’s turn it into something real. 
                    </button>
                </p>

            </div>

        </section>
    );
}

export default DeveloperSearch;