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
    <div dir="rtl">
      {/* Header */}
      <div>
        <h1>بوتیک مهسارا</h1>
        <span>شماره فاکتور: </span>
        <span>{sale.id}</span>
      </div>

      {/* Customer Info */}
      <div>
        <p>{sale.customer_name}</p>
        <p>{saleDate}</p>
      </div>

      {/* Items Table */}
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>محصول</th>
            <th>تعداد</th>
            <th>قیمت واحد (تومان)</th>
            <th>مبلغ (تومان)</th>
            <th>وضعیت پرداخت</th>
          </tr>
        </thead>

        <tbody>
          {sale.sale_items.map((item: any, index: number) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{`${item.product.type} طرح ${item.product.design} ${item.product.color || ""}`}</td>
              <td>{item.quantity.toLocaleString("fa-IR")}</td>
              <td>{item.product.price.toLocaleString("fa-IR")}</td>
              <td>{(item.product.price * item.quantity).toLocaleString("fa-IR")}</td>
              <td>{item.paid ? <span>پرداخت شده</span> : <span>پرداخت نشده</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div>
        <div>
          <span>جمع کل:</span>
          <span>{totalAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        <div>
          <span>مبلغ پرداخت شده:</span>
          <span>{paidAmount.toLocaleString("fa-IR")} تومان</span>
        </div>

        {unpaidAmount > 0 && (
          <div>
            <span>مبلغ پرداخت نشده:</span>
            <span>{unpaidAmount.toLocaleString("fa-IR")} تومان</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div>
        <p>با تشکر از خرید شما</p>
      </div>
    </div>
  );
};

export default PrintableReceipt;
