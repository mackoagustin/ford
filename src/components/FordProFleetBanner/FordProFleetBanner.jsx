import styles from './FordProFleetBanner.module.css';
import Button from '../Button/Button';

const ChevronIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    strokeWidth={2.4}
    stroke="currentColor"
    fill="none"
    className={styles.buttonIcon}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 4.5L15.75 12 8.25 19.5"
    />
  </svg>
);

const FordProFleetBanner = ({ data, onOpen }) => {
  if (!data) return null;

  const openForm = (event) => {
    if (!onOpen) return;
    event.preventDefault();
    onOpen(data.source);
  };

  return (
    <div className={styles.banner} id="flotas">
      <div className={styles.text}>
        <h3 className={`H3 text-color-white ${styles.title}`}>{data.title}</h3>
        <p className={`body-1-16 text-color-white ${styles.subtitle}`}>{data.subtitle}</p>
      </div>
      <Button as="a" href={data.href} variant="secondary" className={styles.cta} onClick={openForm}>
        {data.cta}
        <ChevronIcon />
      </Button>
    </div>
  );
};

export default FordProFleetBanner;
