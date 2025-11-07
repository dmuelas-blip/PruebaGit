import { useState } from 'react';

export default function useForm<T>(initialState: T) {
  const [form, setForm] = useState<T>(initialState);

  const handleChange = (name: keyof T, value: any) => {
    setForm({ ...form, [name]: value });
  };

  const resetForm = () => {
    setForm(initialState);
  };

  return { form, handleChange, resetForm };
}
