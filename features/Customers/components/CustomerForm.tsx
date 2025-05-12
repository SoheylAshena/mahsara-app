import React, { useState } from "react";

interface CustomerData {
  name: string;
  phone?: string;
  email?: string;
}

interface CustomerFormProps {
  onSubmit: (data: CustomerData) => void;
  onCancel: () => void;
  initialData?: CustomerData;
  isEditing?: boolean;
}

const CustomerForm: React.FC<CustomerFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  isEditing = false,
}) => {
  const [formData, setFormData] = useState<CustomerData>(
    initialData || {
      name: "",
      phone: "",
      email: "",
    }
  );

  const [errors, setErrors] = useState<
    Partial<Record<keyof CustomerData, string>>
  >({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when typing
    if (errors[name as keyof CustomerData]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CustomerData, string>> = {};
    let isValid = true;

    // Validate name (required)
    if (!formData.name.trim()) {
      newErrors.name = "نام مشتری الزامی است";
      isValid = false;
    }

    // Validate phone (optional but must be valid if provided)
    if (formData.phone && !/^(\+98|0)?9\d{9}$/.test(formData.phone)) {
      newErrors.phone = "شماره موبایل معتبر نیست";
      isValid = false;
    }

    // Validate email (optional but must be valid if provided)
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "ایمیل معتبر نیست";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">
        {isEditing ? "ویرایش مشتری" : "افزودن مشتری جدید"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="form-label">
              نام مشتری <span className="text-[var(--color-error)]">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${
                errors.name ? "border-[var(--color-error)]" : ""
              }`}
              placeholder="نام و نام خانوادگی"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-[var(--color-error)]">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="form-label">
              شماره موبایل
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`form-input ${
                errors.phone ? "border-[var(--color-error)]" : ""
              }`}
              placeholder="09123456789"
              dir="ltr"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-[var(--color-error)]">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="form-label">
              ایمیل
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${
                errors.email ? "border-[var(--color-error)]" : ""
              }`}
              placeholder="example@email.com"
              dir="ltr"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[var(--color-error)]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-4 space-x-reverse">
          <button
            type="button"
            onClick={onCancel}
            className="btn-outline max-w-xs w-32"
          >
            انصراف
          </button>
          <button type="submit" className="btn-primary max-w-xs w-32">
            {isEditing ? "ذخیره تغییرات" : "افزودن مشتری"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;
