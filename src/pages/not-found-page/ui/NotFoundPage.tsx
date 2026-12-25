import styles from "./NotFoundPage.module.css";

interface NotFoundPageProps {
  className?: string;
}

const NotFoundPage = (props: NotFoundPageProps) => {
  const { className } = props;

  return (
    <div className={`${styles.page} ${className ?? ""}`}>
      <h1>Not Found</h1>
    </div>
  );
};

export default NotFoundPage;
