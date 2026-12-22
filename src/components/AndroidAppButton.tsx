import { Smartphone } from "lucide-react";

// The free lite app for Android (open-papertrade-lite), from its latest GitHub release. GitHub serves
// the file as an attachment, so clicking starts the download without leaving the page.
const APK = "https://github.com/Open-Papertrade/open-papertrade-lite/releases/latest/download/open-papertrade-lite.apk";

export default function AndroidAppButton() {
  return (
    <a href={APK} download="open-papertrade-lite.apk" className="btn btn--quiet">
      <Smartphone size={18} aria-hidden="true" />
      Try the Android app
    </a>
  );
}
