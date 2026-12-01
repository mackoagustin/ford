import styles from './FordProPosventa.module.css';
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

const FordProPosventa = ({ data, onOpen }) => {
  if (!data) return null;

  const openForm = (event) => {
    if (!onOpen) return;
    event.preventDefault();
    onOpen(data.source);
  };

  return (
    <section className={styles.section} id="posventa">
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={`H2 text-color-white ${styles.title}`}>{data.title}</h2>
          <p className={`body-1-16 text-color-white ${styles.subtitle}`}>{data.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {data.items.map((item) => (
            <div key={item.number} className={styles.item}>
              <div className={`text-color-white ${styles.number}`}>{item.number}</div>
              <p className={`subtitle-20 text-color-white ${styles.itemTitle}`}>{item.title}</p>
              <p className={`body-1-16 text-color-white ${styles.itemText}`}>{item.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <Button as="a" href={data.href} variant="primary" onClick={openForm}>
            {data.cta}
            <ChevronIcon />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FordProPosventa;
