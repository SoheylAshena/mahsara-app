import React from "react";

const InventoryTableHeader: React.FC = () => {
  return (
    <thead className="bg-[var(--color-accent-3)] text-xs uppercase">
      <tr>
        <th className="px-4 py-3 font-medium">نام/نوع</th>
        <th className="px-4 py-3 font-medium">طرح</th>
        <th className="px-4 py-3 font-medium">رنگ</th>
        <th className="px-4 py-3 font-medium">قیمت (تومان)</th>
        <th className="px-4 py-3 font-medium">موجودی</th>
        <th className="px-4 py-3 font-medium">وضعیت</th>
        <th className="px-4 py-3 font-medium">عملیات</th>
      </tr>
    </thead>
  );
};

export default InventoryTableHeader;
