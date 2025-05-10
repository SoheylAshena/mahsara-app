export const useApp = () => {
  const features = [
    {
      title: "داشبورد مدیریتی",
      description: "مشاهده خلاصه وضعیت کسب و کار در یک نگاه",
      path: "/dashboard",
    },
    {
      title: "مدیریت فروش",
      description: "ثبت و پیگیری فروش با امکان مدیریت وضعیت پرداخت",
      path: "/sales",
    },

    {
      title: "کنترل موجودی",
      description: "نظارت بر موجودی محصولات و هشدار اتمام موجودی",
      path: "/inventory",
    },
    {
      title: "مدیریت مشتریان",
      description: "ثبت اطلاعات مشتریان و سوابق خرید آنها",
      path: "/customers",
    },
    {
      title: "گزارشات مالی",
      description: "گزارش‌های دقیق فروش، درآمد و محصولات پرفروش",
      path: "/reports",
    },
  ];

  return { features };
};
