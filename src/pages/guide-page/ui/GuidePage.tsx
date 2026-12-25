import styles from "./GuidePage.module.css";

interface GuidePageProps {
  className?: string;
}

const GuidePage = (props: GuidePageProps) => {
  const { className } = props;

  return (
    <div className={`${styles.page} ${className ?? ""}`}>
      <h1>Guide</h1>
    </div>
  );
};

export default GuidePage;