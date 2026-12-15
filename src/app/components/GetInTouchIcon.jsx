import { ReactComponent as MainContactIcon } from "../assets/get-in-touch-icon.svg";
import blogContactIcon from "../../features/blog/assets/get-in-touch-icon.svg";

function GetInTouchIcon({ theme = "main", className = "" }) {
  const iconClassName = `get-in-touch-icon get-in-touch-icon_theme_${theme} ${className}`.trim();

  if (theme === "blog") {
    return (
      <img
        className={iconClassName}
        src={blogContactIcon}
        width="301"
        height="301"
        alt=""
        aria-hidden="true"
      />
    );
  }

  return (
    <MainContactIcon
      className={iconClassName}
      width="301"
      height="301"
      aria-hidden="true"
      focusable="false"
    />
  );
}

export default GetInTouchIcon;
