/* Here, prop is used directly by passing in the skills. This created to render the skills. It helps to prevent repetition when you want to add to the skills.  */

const SkillBadge = ({ skill }) => {
  return <span className="skill-badge">{skill}</span>;
};

export default SkillBadge;
