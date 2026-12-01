import React from "react";
import styles from "./FordProVehicleCard.module.css";
import Button from "../Button/Button";

const ChevronIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    strokeWidth={2.4}
    stroke="currentColor"
    fill="none"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 4.5L15.75 12 8.25 19.5"
    />
  </svg>
);

const FordProVehicleCard = ({ item, onOpen }) => {
  if (!item) {
    return <div className={styles.card}>No data available</div>;
  }

  const detailHref = `/vehiculos/${encodeURIComponent(item.slug ?? item.id)}`;

  const scrollToForm = (e) => {
    e.preventDefault();
    if (onOpen) onOpen("modelo", item.id);
  };

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <img
          className={styles.image}
          src={item.image}
          alt={`Ford ${String(item.title).replace(/\n/g, " ")} para empresas`}
          loading="lazy"
        />
        <h4 className={`H3 text-color-secondary text-center ${styles.title}`}>{item.title}</h4>
        <div className={styles.divider} />
        <p className={`body-1-16 text-color-primary text-center ${styles.text}`}>{item.text}</p>
      </div>

      <div className={styles.buttonWrapper}>
        <Button
          as="a"
          href={detailHref}
          variant="quarter"
          className={styles.sheetBtn}
        >
          {item.ctaPrimaryText || "Mostrar ficha técnica"}
        </Button>
        <Button
          as="a"
          href="#contacto"
          variant="primary100"
          className={styles.quoteBtn}
          onClick={scrollToForm}
        >
          {item.ctaSecondaryText || "Cotizar"}
          <ChevronIcon />
        </Button>
      </div>
    </div>
  );
};

export default FordProVehicleCard;
