import FeatureCard from "./FatureCard";

const FeaturesList = () => {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {features.map((feature, index) => (
        <FeatureCard key={index} feature={feature} />
      ))}
    </div>
  );
};

export default FeaturesList;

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
