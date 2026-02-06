import { faBell } from "@fortawesome/free-regular-svg-icons";
import { faChevronDown, faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Avatar, Badge } from "antd";

export const Topbar = () => {
  return (
    <header className="h-16 bg-background  flex items-center px-6 justify-between">
      <div className="relative w-72">
        <FontAwesomeIcon
          icon={faSearch}
          className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
        />
        <input
          placeholder="Search..."
          className="w-full pl-9 pr-3 py-2 text-sm rounded-md bg-gray-100 focus:outline-none"
        />
      </div>
      <div className="flex items-center gap-4">
        <div>
          <FontAwesomeIcon icon={faBell} className=" text-muted-foreground" />
          <Badge dot className="right-3 -top-1" />
        </div>
        <div className="flex gap-3 items-center bg-gray-100 p-2 rounded-3xl">
          <Avatar src="/profile.jpg" />
          <p className="text-sm font-medium">Mohamed</p>
          <FontAwesomeIcon icon={faChevronDown} />
        </div>
      </div>
    </header>
  );
};
