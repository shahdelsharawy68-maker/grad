import React from "react";
import { LayoutDashboard, FileText, Settings, LogOut, ShoppingCart } from "lucide-react";

const Sidebar = () => {
  return (
    <aside 
      className="bg-white border-start d-flex flex-column justify-content-between py-4 position-fixed end-0"
      style={{ 
        width: "220px", 
        top: "56px", 
        bottom: 0, 
        zIndex: 1040 
      }}
      dir="rtl"
    >
      <div>
        <div className="px-3 mb-4">
          <div className="bg-light rounded-3 p-3 text-center">
            <div className="bg-white rounded-3 shadow-sm d-flex align-items-center justify-content-center mx-auto mb-2" 
                 style={{ width: "44px", height: "44px" }}>
              <FileText size={20} className="text-primary" />
            </div>
            <p className="mb-0 fw-bold small text-dark">عباد الرحمن لخدمات المحمول</p>
          </div>
        </div>

        <nav className="nav flex-column px-2">
          <div className="nav-link d-flex align-items-center gap-2 bg-light text-primary rounded-3 mb-1 fw-semibold">
            <FileText size={18} />
            <span>الإيصالات</span>
          </div>
          <div className="nav-link d-flex align-items-center gap-2 text-secondary rounded-3 mb-1">
            <LayoutDashboard size={18} />
            <span>لوحة التحكم</span>
          </div>
          <div className="nav-link d-flex align-items-center gap-2 text-secondary rounded-3">
            <Settings size={18} />
            <span>الإعدادات</span>
          </div>
        </nav>
      </div>

      <div className="px-3">
        <button className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 mb-3 py-2 small fw-bold">
          <ShoppingCart size={16} />
          <span>طلب قطعة غيار</span>
        </button>
        <button className="btn text-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2 small fw-bold border-0">
          <LogOut size={16} />
          <span>خروج</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;












