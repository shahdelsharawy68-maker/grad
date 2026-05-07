import React, { useState, useEffect } from "react";
import FilterBar from "../components/AllReceipts/FilterBar";
import ReceiptsTable from "../components/AllReceipts/ReceiptsTable";
import Pagination from "../components/AllReceipts/Pagination";
import { useReceiptFilter } from "../hooks/useReceiptFilter";

const ITEMS_PER_PAGE = 10;
const STORAGE_CURRENT_PAGE = "receipts_current_page";

const ReceiptsPage = () => {
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [currentPage, setCurrentPage] = useState(() => {
    const saved = localStorage.getItem(STORAGE_CURRENT_PAGE);
    return saved ? parseInt(saved) : 1;
  });

  const {
    activeFilter,
    setActiveFilter,
    showUrgentOnly,
    setShowUrgentOnly,
    searchQuery,
    setSearchQuery,
    filteredReceipts,
  } = useReceiptFilter(receipts);

  useEffect(() => {
    fetch("/api/receipts")
      .then((res) => res.json())
      .then((data) => {
        setReceipts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_CURRENT_PAGE, currentPage);
  }, [currentPage]);

  const handleFilterChange = (status) => {
    setActiveFilter(status);
    setCurrentPage(1);
  };

  const handleUrgentToggle = (val) => {
    setShowUrgentOnly(val);
    setCurrentPage(1);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const paginated = filteredReceipts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  if (loading) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">جاري التحميل...</p>
      </div>
    );
  }

  return (
    <div>
      <FilterBar
        activeFilter={activeFilter}
        setActiveFilter={handleFilterChange}
        showUrgentOnly={showUrgentOnly}
        setShowUrgentOnly={handleUrgentToggle}
        searchQuery={searchQuery}
        setSearchQuery={handleSearch}
      />
      <ReceiptsTable data={paginated} />
      <Pagination
        currentPage={currentPage}
        totalItems={filteredReceipts.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default ReceiptsPage;