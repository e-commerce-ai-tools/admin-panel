import React from "react";
import useTitle from "../hooks/useTitle";
import Logo from "../components/common/Logo";
import Link from "../components/extra/Link";
import TelegramIcon from "../components/extra/icons/TelegramIcon";
import InstagramIcon from "../components/extra/icons/InstagramIcon";
import FacebookIcon from "../components/extra/icons/FacebookIcon";
import OpenSeaIcon from "../components/extra/icons/OpenSeaIcon";

const LinksPage: React.FC = () => {
  useTitle("Links");

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Logo
        style={{
          width: 500,
          marginRight: "auto",
          marginLeft: "auto",
          maxWidth: "90%",
        }}
      />
      <div
        style={{
          marginTop: 30,
          marginBottom: 30,
          maxWidth: "90%",
        }}
      >
        <Link
          text="Telegram Bot"
          icon={<TelegramIcon style={{ width: 28 }} />}
          link="https://t.me/AcidHouseStoreQABot"
        />
        <Link
          text="Instagram"
          icon={<InstagramIcon style={{ width: 28 }} />}
          link="https://www.instagram.com/acid.house.store/"
        />
        <Link text="Facebook" icon={<FacebookIcon style={{ width: 27 }} />} link="#" />
        <Link text="OpenSea" icon={<OpenSeaIcon style={{ width: 28 }} />} link="#" />
      </div>
    </div>
  );
};

export default LinksPage;
