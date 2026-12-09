import React from "react";
import { Out } from "./UI";
import { profile } from "../content";

export default function Footer() {
  return (
    <footer className="site-footer wrap">
      <p>
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Shiva Yadav
      </p>
      <ul>
        <li><Out className="u-link" href={profile.instagram}>Instagram</Out></li>
        <li><Out className="u-link" href={profile.youtube}>YouTube</Out></li>
        <li><Out className="u-link" href={profile.source}>Site source</Out></li>
        <li><a className="u-link" href="#top">Back to top</a></li>
      </ul>
    </footer>
  );
}
