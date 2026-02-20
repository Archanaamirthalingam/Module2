import { useState, useEffect, useRef, useMemo } from "react";
import { products } from "./data/products";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import SearchBar from "./components/SearchBar";
import ReusableTable from "./components/ReusableTable";
import FooterSummary from "./components/FooterSummary";

export default function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [clickDisplay, setClickDisplay] = useState(0);

  const inputRef = useRef(null);
  const clickCountRef = useRef(0);

 
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

 
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) setDarkMode(JSON.parse(saved));
  }, []);

 
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const totalPrice = useMemo(() => {
    return filteredProducts.reduce((accurate, p) => accurate + p.price, 0);
  }, [filteredProducts]);

  const handleSearchClick = () => {
    clickCountRef.current += 1;
    setClickDisplay(clickCountRef.current);
  };

  const columns = [
    { header: "Product", accessor: "name" },
    { header: "Price", accessor: "price" },
    { header: "Category", accessor: "category" },
  ];

  const categories = [...new Set(products.map((p) => p.category))].length;

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white min-h-screen p-6" : "bg-gray-100 text-black min-h-screen p-6"}>
      <div className="max-w-5xl mx-auto">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <StatsCards
          total={products.length}
          categories={categories}
          showing={filteredProducts.length}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
          inputRef={inputRef}
          handleSearchClick={handleSearchClick}
        />

        <ReusableTable columns={columns} data={filteredProducts} />

        <FooterSummary
          totalPrice={totalPrice}
          clickDisplay={clickDisplay}
        />
      </div>
    </div>
  );
}