import { useState, useEffect } from "react";

export const useReceiptFilter = (receipts) => {
  // استرجاع الفلاتر المحفوظة
  const [activeFilter, setActiveFilter] = useState(() => {
    const saved = localStorage.getItem("receipts_active_filter");
    return saved || "الكل";
  });
  
  const [showUrgentOnly, setShowUrgentOnly] = useState(() => {
    const saved = localStorage.getItem("receipts_show_urgent");
    return saved === "true";
  });
  
  const [searchQuery, setSearchQuery] = useState(() => {
    const saved = localStorage.getItem("receipts_search_query");
    return saved || "";
  });
  
  const [filteredReceipts, setFilteredReceipts] = useState([]);

  // حفظ الفلاتر عند تغييرها
  useEffect(() => {
    localStorage.setItem("receipts_active_filter", activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    localStorage.setItem("receipts_show_urgent", showUrgentOnly);
  }, [showUrgentOnly]);

  useEffect(() => {
    localStorage.setItem("receipts_search_query", searchQuery);
  }, [searchQuery]);

  // تطبيق الفلاتر
  useEffect(() => {
    let result = [...receipts];

    if (activeFilter !== "الكل") {
      result = result.filter((r) => r.status === activeFilter);
    }

    if (showUrgentOnly) {
      result = result.filter((r) => r.urgent === true);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      result = result.filter(
        (r) =>
          r.id.toLowerCase().includes(query) ||
          r.phone.includes(query) ||
          r.customerName.includes(query)
      );
    }

    setFilteredReceipts(result);
  }, [activeFilter, showUrgentOnly, searchQuery, receipts]);

  return {
    activeFilter,
    setActiveFilter,
    showUrgentOnly,
    setShowUrgentOnly,
    searchQuery,
    setSearchQuery,
    filteredReceipts,
  };
};