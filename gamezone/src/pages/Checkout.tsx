import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ShoppingBag,
  ArrowLeft,
  Banknote,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

import type { CartItem } from "../types/cart";

interface CheckoutProps {
  items: CartItem[];
  onOrderComplete: () => void;
}

type PaymentMethod = "cash" | "card";

function Checkout({ items, onOrderComplete }: CheckoutProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (items.length === 0) return;

    onOrderComplete();
    setOrderPlaced(true);
  };

  // ORDER SUCCESS
  if (orderPlaced) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <CheckCircle size={80} className="text-green-400" />

        <h1 className="mt-6 text-4xl font-black">Order Successful!</h1>

        <p className="mt-4 max-w-md text-gray-400">
          Thank you for shopping at GAMEZONE. Your order has been received.
        </p>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#151520] p-5">
          <p className="text-sm text-gray-400">Selected payment method</p>

          <p className="mt-2 flex items-center justify-center gap-2 font-bold">
            {paymentMethod === "cash" ? (
              <>
                <Banknote size={20} className="text-purple-400" />
                Cash on Delivery
              </>
            ) : (
              <>
                <CreditCard size={20} className="text-purple-400" />
                Card Payment (Demo)
              </>
            )}
          </p>

          {paymentMethod === "card" && (
            <p className="mt-2 text-xs text-gray-400">
              Demonstration payment only. No money was charged.
            </p>
          )}
        </div>

        <Link
          to="/"
          className="mt-8 rounded-xl bg-purple-600 px-8 py-4 font-bold transition hover:bg-purple-700"
        >
          Back to Home
        </Link>
      </section>
    );
  }

  // EMPTY CART
  if (items.length === 0) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <ShoppingBag size={65} className="text-gray-500" />

        <h1 className="mt-6 text-3xl font-black">Your cart is empty</h1>

        <p className="mt-3 text-gray-400">
          Add some products before placing an order.
        </p>

        <Link
          to="/products"
          className="mt-8 rounded-xl bg-purple-600 px-8 py-4 font-bold transition hover:bg-purple-700"
        >
          Browse Products
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      {/* PAGE TITLE */}
      <div className="mb-10">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </Link>

        <p className="font-bold uppercase tracking-widest text-purple-500">
          GAMEZONE
        </p>

        <h1 className="mt-2 text-4xl font-black">Checkout</h1>

        <p className="mt-3 text-gray-400">
          Complete your information to place your order.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* CUSTOMER INFORMATION */}
        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-[#151520] p-6 sm:p-8">
            <h2 className="mb-6 text-2xl font-bold">Customer Information</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  required
                  minLength={3}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 outline-none transition focus:border-purple-500"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="example@email.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 outline-none transition focus:border-purple-500"
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  required
                  minLength={6}
                  autoComplete="tel"
                  placeholder="+995 555 123 456"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 outline-none transition focus:border-purple-500"
                />
              </div>

              {/* CITY */}
              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-semibold"
                >
                  City
                </label>

                <input
                  id="city"
                  type="text"
                  name="city"
                  required
                  autoComplete="address-level2"
                  placeholder="Tbilisi"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 outline-none transition focus:border-purple-500"
                />
              </div>

              {/* ADDRESS */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="mb-2 block text-sm font-semibold"
                >
                  Delivery Address
                </label>

                <input
                  id="address"
                  type="text"
                  name="address"
                  required
                  minLength={5}
                  autoComplete="street-address"
                  placeholder="Street, building, apartment"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 outline-none transition focus:border-purple-500"
                />
              </div>
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="rounded-2xl border border-white/10 bg-[#151520] p-6 sm:p-8">
            <h2 className="mb-2 text-2xl font-bold">Payment Method</h2>

            <p className="mb-6 text-sm text-gray-400">
              Choose how you want to pay for your order.
            </p>

            <div className="space-y-4">
              {/* CASH PAYMENT */}
              <label
                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                  paymentMethod === "cash"
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/10 hover:border-purple-500/50"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                  className="h-4 w-4 accent-purple-500"
                />

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/10">
                  <Banknote size={27} className="text-green-400" />
                </div>

                <div className="flex-1">
                  <p className="font-bold">Cash on Delivery</p>

                  <p className="mt-1 text-sm text-gray-400">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>

              {/* CARD PAYMENT */}
              <label
                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                  paymentMethod === "card"
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/10 hover:border-purple-500/50"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="h-4 w-4 accent-purple-500"
                />

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10">
                  <CreditCard size={27} className="text-purple-400" />
                </div>

                <div className="flex-1">
                  <p className="font-bold">Credit / Debit Card</p>

                  <p className="mt-1 text-sm text-gray-400">
                    Demonstration card payment.
                  </p>
                </div>
              </label>
            </div>

            {/* CARD DEMO INFORMATION */}
            {paymentMethod === "card" && (
              <div className="mt-5 flex gap-3 rounded-xl border border-purple-500/30 bg-purple-500/10 p-4">
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-purple-400"
                />

                <div>
                  <p className="font-semibold">Demo Payment Mode</p>

                  <p className="mt-1 text-sm text-gray-400">
                    This is a demonstration only. No real card details are
                    required and no money will be charged.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full rounded-xl bg-purple-600 py-4 text-lg font-bold transition hover:bg-purple-700"
          >
            Place Order
          </button>
        </form>

        {/* ORDER SUMMARY */}
        <aside className="h-fit rounded-2xl border border-white/10 bg-[#151520] p-6">
          <h2 className="mb-6 text-2xl font-bold">Order Summary</h2>

          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{item.name}</h3>

                  <p className="mt-1 text-sm text-gray-400">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-1 font-bold text-purple-400">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>

              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Delivery</span>

              <span className="text-green-400">Free</span>
            </div>

            <div className="flex justify-between border-t border-white/10 pt-4 text-xl font-black">
              <span>Total</span>

              <span className="text-purple-400">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
