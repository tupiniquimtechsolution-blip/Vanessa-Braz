export default function Payments() {
  return (
    <section className="payments md:col-span-12 lg:col-span-3" aria-label="Formas de pagamento">
      <h3>Formas de pagamento</h3>
      <div className="payment-marks">
        <span>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="#188578" aria-hidden="true">
            <path d="M5 6.3 10.3 1a2.4 2.4 0 0 1 3.4 0L19 6.3h-1.6a3 3 0 0 0-2.2.9L12 10.4 8.8 7.2a3 3 0 0 0-2.2-.9ZM5 17.7h1.6a3 3 0 0 0 2.2-.9l3.2-3.2 3.2 3.2a3 3 0 0 0 2.2.9H19L13.7 23a2.4 2.4 0 0 1-3.4 0Z"/>
            <path d="M3.5 7.8h3.1q.6 0 1.1.5l3.2 3.2q1.1 1.1 2.2 0l3.2-3.2q.5-.5 1.1-.5h3.1l2.5 2.5a2.4 2.4 0 0 1 0 3.4l-2.5 2.5h-3.1q-.6 0-1.1-.5l-3.2-3.2q-1.1-1.1-2.2 0l-3.2 3.2q-.5.5-1.1.5H3.5L1 13.7a2.4 2.4 0 0 1 0-3.4Z"/>
          </svg>Pix
        </span>
        <span className="visa">Visa</span>
        <span><svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true">
          <circle cx="11" cy="11" r="10" fill="#eb001b"/><circle cx="23" cy="11" r="10" fill="#f79e1b"/>
          <path d="M17 3a10 10 0 0 1 0 16 10 10 0 0 1 0-16" fill="#ff5f00"/>
        </svg><span className="sr-only">Mastercard</span></span>
      </div>
      <p>Visa e Mastercard no crédito e no débito.</p>
    </section>
  );
}
