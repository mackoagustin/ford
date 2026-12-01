import styles from './BannerFordPro.module.css'
import Button from "../Button/Button";
import useIsMobile from "../../hook/useIsMobile";

const ChevronIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    strokeWidth={2.4}
    stroke="currentColor"
    fill="none"
    className={styles["button-icon"]}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 4.5L15.75 12 8.25 19.5"
    />
  </svg>
);

const BannerFordPro = ({ onOpen }) => {
  const isMobile = useIsMobile();

  const openForm = (event) => {
    event.preventDefault();
    onOpen?.("hero");
  };

  return (
    <div className={styles.wraper} id="inicio">
      <img
        src={isMobile ? "/img/banners/ford_pro_mobile.jpg" : "/img/banners/ford_pro.webp"}
        alt="Flota de Ford Transit y Ranger XL de Auto Special"
        className={styles.image}
        loading="lazy"
      />
      <div className={styles.content}>
        <div className={styles.textBlock}>
          <p className={styles.eyebrow}>Ford Pro™ · Ventas corporativas</p>
          <h1 className={styles.title}>
            Transit y Ranger XL
            <span className={styles.titleSub}>
              para tu empresa, con leasing y financiación
            </span>
          </h1>
          <p className={styles.subTitle}>
            Asesoramiento para pymes, emprendedores y flotas en Auto Special, concesionario oficial Ford.
          </p>
        </div>

        <div className={styles.actions}>
          <Button
            as="a"
            href="#contacto"
            variant={isMobile ? "primary100" : "primary"}
            onClick={openForm}
          >
            Cotizar para mi empresa
            <ChevronIcon />
          </Button>
          <Button
            as="a"
            href="#financiacion"
            variant={isMobile ? "secondary" : "secondary"}
            className={isMobile ? styles.secondaryMobile : undefined}
          >
            Ver opciones de financiación
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BannerFordPro;
