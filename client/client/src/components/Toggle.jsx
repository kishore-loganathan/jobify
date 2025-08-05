import { BsFillSunFill, BsFillMoonFill } from 'react-icons/bs';
import Wrapper from '../assets/wrappers/ThemeToggle';
import { usedashboard } from '../pages/DashboardLayout';

const ThemeToggle = () => {
  const { toggleDarkMode, IsdarkMode } = usedashboard();
  return (
    <Wrapper onClick={toggleDarkMode}>
      {IsdarkMode ? (
        <BsFillSunFill className="toggle-icon" />
      ) : (
        <BsFillMoonFill className="toggle-icon" />
      )}
    </Wrapper>
  );
};

export default ThemeToggle;