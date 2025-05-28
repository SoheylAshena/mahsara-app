interface PrintableReceiptProps {
  sale: any;
  totalAmount: number;
  paidAmount: number;
  unpaidAmount: number;
  saleDate: string;
}

const PrintableReceipt: React.FC<PrintableReceiptProps> = ({
  sale,
  totalAmount,
  paidAmount,
  unpaidAmount,
  saleDate,
}) => {
  return (
    <div
      dir="rtl"
      className="mx-auto max-w-3xl bg-white p-8 text-gray-800 shadow-sm"
      style={{ fontFamily: "YekanPrint, sans-serif" }}
    >
      {/* Header */}
      <div className="mb-6 border-b border-gray-200 pb-4">
        <h1 className="mb-2 text-center text-2xl font-bold">بوتیک مهسارا</h1>
        <div className="flex justify-between text-sm">
          <span className="font-medium">شماره فاکتور: </span>
          <span>{sale.id}</span>
        </div>
      </div>

      {/* Customer Info */}
      <div className="mb-6 flex justify-between text-sm">
        <p className="font-medium">{sale.customer_name}</p>
        <p className="text-gray-600">{saleDate}</p>
      </div>

      {/* Items Table */}
      <table className="mb-6 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-300 bg-gray-50">
            <th className="px-2 py-2 text-right">#</th>
            <th className="px-2 py-2 text-right">محصول</th>
            <th className="px-2 py-2 text-right">تعداد</th>
            <th className="px-2 py-2 text-right">قیمت واحد (تومان)</th>
            <th className="px-2 py-2 text-right">مبلغ (تومان)</th>
            <th className="px-2 py-2 text-right">وضعیت پرداخت</th>
          </tr>
        </thead>

        <tbody>
          {sale.sale_items.map((item: any, index: number) => (
            <tr key={item.id} className="border-b border-gray-200">
              <td className="px-2 py-2">{(index + 1).toLocaleString("fa-IR")}</td>
              <td className="px-2 py-2">{`${item.product.type} طرح ${item.product.design} ${item.product.color || ""}`}</td>
              <td className="px-2 py-2">{item.quantity.toLocaleString("fa-IR")}</td>
              <td className="px-2 py-2">{item.product.price.toLocaleString("fa-IR")}</td>
              <td className="px-2 py-2">
                {(item.product.price * item.quantity).toLocaleString("fa-IR")}
              </td>
              <td className="px-2 py-2">
                {item.paid ? (
                  <span className="rounded-md bg-green-100 px-2 py-1 text-xs text-green-800">
                    پرداخت شده
                  </span>
                ) : (
                  <span className="rounded-md bg-red-100 px-2 py-1 text-xs text-red-800">
                    پرداخت نشده
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="mb-6 space-y-2 rounded-md bg-gray-50 p-4 text-sm">
        <div className="flex justify-between">
          <span className="font-medium">جمع کل:</span>
          <span>{totalAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">مبلغ پرداخت شده:</span>
          <span className="text-green-600">{paidAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        {unpaidAmount > 0 && (
          <div className="flex justify-between">
            <span className="font-medium">مبلغ پرداخت نشده:</span>
            <span className="text-red-600">{unpaidAmount.toLocaleString("fa-IR")} تومان</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 border-t border-gray-200 pt-4 text-center text-sm text-gray-500">
        <p>با تشکر از خرید شما</p>
      </div>
    </div>
  );
};

export default PrintableReceipt;
