import { motion } from "framer-motion";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { achievements } from "../constants/achievements";

const AchievementCard = ({ achievement }) => (
  <div className="bg-tertiary p-5 rounded-2xl mb-6 flex items-start gap-4 shadow-lg">
    <div className="text-4xl">{achievement.icon}</div>
    <div>
      <h3 className="text-white text-[20px] font-bold">{achievement.title}</h3>
      <p className="text-secondary text-[15px] mt-1">{achievement.description}</p>
      <div className="text-xs text-gray-400 mt-2">{achievement.date}</div>
    </div>
  </div>
);

export const Achievements = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Milestones & Recognition</p>
        <h2 className={styles.sectionHeadText}>Achievements</h2>
      </motion.div>
      <div className="mt-10 flex flex-col gap-4">
        {achievements.map((achievement, idx) => (
          <AchievementCard key={idx} achievement={achievement} />
        ))}
      </div>
    </>
  );
};
