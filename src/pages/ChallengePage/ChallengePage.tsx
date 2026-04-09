import styles from "./ChallengePage.module.css";
import ChallengeComponent from "../../components/ChallengeComponent/ChallengeComponent";

const ChallengePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <ChallengeComponent />
    </div>
  );
};

export default ChallengePage;
