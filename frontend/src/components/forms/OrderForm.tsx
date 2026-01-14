import React, { useState } from "react";
import axios from "axios";

const OrderForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [desc, setDesc] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
        name,
        email,
        description: desc
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (submitted) return <p className="text-green-600">Заказ отправлен!</p>;

  return (
    <form className="flex flex-col gap-2 w-full max-w-md" onSubmit={handleSubmit}>
      <input className="border p-2" placeholder="Имя" value={name} onChange={e => setName(e.target.value)} required />
      <input className="border p-2" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <textarea className="border p-2" placeholder="Описание задачи" value={desc} onChange={e => setDesc(e.target.value)} />
      <button className="bg-blue-600 text-white p-2 mt-2" type="submit">Отправить заказ</button>
    </form>
  );
};

export default OrderForm;
