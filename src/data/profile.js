// Jembatan data: seluruh konten berasal dari folder `content/`.
// Edit `content/profile.json` dan `content/socials.json`, bukan file ini.

import profileData from "../../content/profile.json";
import socials from "../../content/socials.json";
import { assetUrl } from "./assets";

export const profile = {
  ...profileData,
  avatar: assetUrl(profileData.avatar),
  socials,
};
