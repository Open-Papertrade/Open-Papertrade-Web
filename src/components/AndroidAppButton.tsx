"use client";

import { useEffect, useState } from "react";
import { Smartphone } from "lucide-react";

// The free lite app for Android (open-papertrade-lite). The release page explains how to install it
// and works anywhere; on an Android phone the button downloads the app itself.
const RELEASE_PAGE = "https://github.com/Open-Papertrade/open-papertrade-lite/releases/latest";
const APK = `${RELEASE_PAGE}/download/open-papertrade-lite.apk`;

export default function AndroidAppButton() {
  const [onAndroid, setOnAndroid] = useState(false);

  useEffect(() => {
    setOnAndroid(/Android/i.test(navigator.userAgent));
  }, []);

  return (
    <a
      href={onAndroid ? APK : RELEASE_PAGE}
      {...(onAndroid ? {} : { target: "_blank", rel: "noreferrer" })}
      className="btn btn--quiet"
    >
      <Smartphone size={18} aria-hidden="true" />
      Try the Android app
    </a>
  );
}
