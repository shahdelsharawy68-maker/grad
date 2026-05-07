import React from "react";
import { Eye, User } from "lucide-react";

const statusStyle = {
  "تم التسليم": { backgroundColor: "#d1fae5", color: "#065f46" },
  "قيد الانتظار": { backgroundColor: "#fef9c3", color: "#854d0e" },
  "قيد الإصلاح": { backgroundColor: "#fef3c7", color: "#92400e" },
  جاهز: { backgroundColor: "#dbeafe", color: "#1e40af" },
};

const tagStyle = {
  عاجل: { backgroundColor: "#dc3545", color: "#fff" },
  "إتصال أولا": { backgroundColor: "#0d6efd", color: "#fff" },
};

const ReceiptRow = ({ receipt }) => {
  const sStyle = statusStyle[receipt.status] || {
    backgroundColor: "#e9ecef",
    color: "#333",
  };

  return (
    <tr style={{ fontSize: "13px" }}>
      <td className="fw-bold text-primary">{receipt.id}</td>

      <td>
        <div className="fw-semibold">{receipt.customerName}</div>
        <small className="text-muted">{receipt.phone}</small>
      </td>

      <td>{receipt.device}</td>

      <td>{receipt.issue}</td>

      <td className="text-muted">
        <div className="d-flex align-items-center justify-content-center gap-1">
          <User size={13} />
          <span>{receipt.tech}</span>
        </div>
      </td>

      <td className="text-muted">{receipt.receiveDate}</td>

      <td className="text-muted">{receipt.deliveryDue}</td>

      <td>
        <span
          style={{
            ...sStyle,
            borderRadius: "20px",
            padding: "4px 12px",
            fontSize: "12px",
            fontWeight: "500",
            whiteSpace: "nowrap",
          }}
        >
          {receipt.status}
        </span>
      </td>

      <td>
        <div className="d-flex flex-column gap-1 align-items-center">
          {receipt.tags && receipt.tags.map((tag) => (
            <span
              key={tag}
              style={{
                ...tagStyle[tag],
                borderRadius: "6px",
                padding: "2px 8px",
                fontSize: "11px",
                fontWeight: "600",
                whiteSpace: "nowrap",
              }}
            >
              {tag === "عاجل" ? "! عاجل" : tag}
            </span>
          ))}
        </div>
      </td>

      <td className="text-muted">
        {receipt.deliveredDate ? receipt.deliveredDate : "—"}
      </td>

      <td>
        <button
          className="btn btn-sm d-flex align-items-center gap-1 mx-auto"
          style={{
            color: "#0d6efd",
            backgroundColor: "transparent",
            border: "none",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          <Eye size={15} />
          عرض
        </button>
      </td>
    </tr>
  );
};

export default ReceiptRow;