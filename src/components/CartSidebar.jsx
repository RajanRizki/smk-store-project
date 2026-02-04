import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";

function CartSidebar({
  isOpen,
  closeCart,
  cartItems = [],
  updateQty,
  removeItem,
}) {
  // cart | qr | struk
  const [view, setView] = useState("cart");

  // Total harga
  const totalPrice = cartItems.reduce(
    (total, item) => total + (item.price || 0) * (item.qty || 0),
    0
  );

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);

  const handleCloseSidebar = () => {
    setView("cart");
    closeCart();
  };

  return (
    <>
      {/* OVERLAY */}
      <div
        className={`cart-overlay ${isOpen ? "open" : ""}`}
        onClick={handleCloseSidebar}
      />

      {/* SIDEBAR */}
      <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
        {/* HEADER */}
        <div className="cart-header">
          <h2>
            {view === "cart" && "Keranjang"}
            {view === "qr" && "Pembayaran"}
            {view === "struk" && "Struk"}
          </h2>
          <button className="close-btn" onClick={handleCloseSidebar}>
            &times;
          </button>
        </div>

        {/* CONTENT */}
        <div
          style={{
            padding: "10px",
            overflowY: "auto",
            flex: 1,
          }}
        >
          {/* ===== CART ===== */}
          {view === "cart" &&
            (cartItems.length === 0 ? (
              <div
  style={{
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "#6b7280",
  }}
>
  <div style={{ fontSize: "3rem", marginBottom: "10px" }}>🛒</div>
  <h3 style={{ margin: 0 }}>Keranjang kamu kosong</h3>
  <p style={{ fontSize: "0.85rem", marginTop: "5px" }}>
    Yuk tambahin produk dulu
  </p>
</div>

            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="cart-item"
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "15px",
                    borderBottom: "1px solid #eee",
                    paddingBottom: "10px",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "55px",
                      height: "55px",
                      borderRadius: "6px",
                      objectFit: "cover",
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: "0.9rem" }}>
                      {item.name}
                    </h4>
                    <small>{formatRupiah(item.price)}</small>
                  </div>

                  {/* QTY + REMOVE */}
                  <div className="qty-control">
                    <button onClick={() => updateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>+</button>

                    <button
                      onClick={() => removeItem(item.id)}
                      style={{
                        marginLeft: "6px",
                        background: "none",
                        border: "none",
                        color: "red",
                        cursor: "pointer",
                      }}
                      title="Hapus"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            ))}

          {/* ===== QR ===== */}
          {view === "qr" && (
            <div style={{ textAlign: "center" }}>
              <p>Scan QRIS:</p>
              <QRCodeCanvas
                value={`SMK-STORE-${totalPrice}`}
                size={180}
              />
              <h3 style={{ marginTop: "10px" }}>
                {formatRupiah(totalPrice)}
              </h3>
              <button
                className="checkout-btn"
                style={{ marginTop: "15px", background: "#16a34a" }}
                onClick={() => setView("struk")}
              >
                Konfirmasi Bayar
              </button>
            </div>
          )}

          {/* ===== STRUK ===== */}
          {view === "struk" && (
            <div
              style={{
                background: "#fffef0",
                padding: "15px",
                border: "1px dashed #000",
                fontFamily: "monospace",
              }}
            >
              <center>
                <strong>SMK STORE</strong>
                <p>=====================</p>
              </center>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.8rem",
                  }}
                >
                  <span>
                    {item.name} x{item.qty}
                  </span>
                  <span>{formatRupiah(item.price * item.qty)}</span>
                </div>
              ))}

              <p>=====================</p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: "bold",
                }}
              >
                <span>TOTAL</span>
                <span>{formatRupiah(totalPrice)}</span>
              </div>

              <button
                style={{
                  width: "100%",
                  marginTop: "15px",
                  padding: "8px",
                  cursor: "pointer",
                }}
                onClick={handleCloseSidebar}
              >
                Selesai
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        {view === "cart" && cartItems.length > 0 && (
          <div className="cart-footer">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              <span>Total</span>
              <span>{formatRupiah(totalPrice)}</span>
            </div>
            <button
              className="checkout-btn"
              onClick={() => setView("qr")}
            >
              Bayar Sekarang
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartSidebar;
