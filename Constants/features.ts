import { FaChartBar, FaShoppingCart, FaBoxes, FaUsers, FaFileAlt } from "react-icons/fa";
import { IconType } from "react-icons";

interface Feature {
  title: string;
  description: string;
  path: string;
  icon: IconType;
}

const features: Feature[] = [
  {
    title: "داشبورد مدیریتی",
    description: "مشاهده خلاصه وضعیت کسب و کار در یک نگاه",
    path: "/dashboard",
    icon: FaChartBar,
  },
  {
    title: "مدیریت فروش",
    description: "ثبت و پیگیری فروش با امکان مدیریت وضعیت پرداخت",
    path: "/sales",
    icon: FaShoppingCart,
  },
  {
    title: "کنترل موجودی",
    description: "نظارت بر موجودی محصولات و هشدار اتمام موجودی",
    path: "/inventory",
    icon: FaBoxes,
  },
  {
    title: "مدیریت مشتریان",
    description: "ثبت اطلاعات مشتریان و سوابق خرید آنها",
    path: "/customers",
    icon: FaUsers,
  },
  {
    title: "گزارشات مالی",
    description: "گزارش‌های دقیق فروش، درآمد و محصولات پرفروش",
    path: "/reports",
    icon: FaFileAlt,
  },
];

export default features;
