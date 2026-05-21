import { useEffect, useState } from "react";

function Footer() {
  const [info, setInfo] = useState("");

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const platform = navigator.platform;

    localStorage.setItem("userAgent", userAgent);
    localStorage.setItem("platform", platform);

    const ua = localStorage.getItem("userAgent");
    const pf = localStorage.getItem("platform");

    setInfo(`Browser: ${ua} | OS: ${pf}`);
  }, []);

  return (
    <footer>
      <p>{info}</p>
    </footer>
  );
}

export default Footer;