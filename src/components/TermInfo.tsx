import { User, WebsiteName, Wrapper } from "./styles/TerminalInfo.styled";
import { profile } from "../data/portfolio";

const TermInfo = () => {
  return (
    <Wrapper>
      <User>{profile.user}</User>@<WebsiteName>{profile.host}</WebsiteName>:$ ~
    </Wrapper>
  );
};

export default TermInfo;
