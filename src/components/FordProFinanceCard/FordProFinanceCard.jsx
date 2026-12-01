import styles from './FordProFinanceCard.module.css';
import Button from '../Button/Button';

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

const FordProFinanceCard = ({ data, onOpen }) => {
  if (!data) return null;

  const openForm = (event) => {
    if (!data.source || !onOpen) return;
    event.preventDefault();
    onOpen(data.source);
  };

  return (
    <div className={styles.card} id={data.id === "leasing" ? "leasing" : undefined}>
      <div className={styles.info}>
        <h4 className="H3 text-color-secondary">{data.title}</h4>
        <p className="body-1-16 text-color-primary">{data.text}</p>
      </div>
      <Button as="a" href={data.href} variant="primary100" onClick={openForm}>
        {data.cta}
        <ChevronIcon />
      </Button>
    </div>
  );
};

export default FordProFinanceCard;
