import React from "react";

const InventoryTableHeader: React.FC = () => {
  return (
    <thead className="bg-accent-3 text-text-dark text-xs font-medium tracking-wider uppercase">
      <tr>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">نام/نوع</th>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">طرح</th>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">رنگ</th>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">قیمت (تومان)</th>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">موجودی</th>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">وضعیت</th>
        <th className="px-4 py-3.5 font-semibold whitespace-nowrap">عملیات</th>
      </tr>
    </thead>
  );
};

export default InventoryTableHeader;
