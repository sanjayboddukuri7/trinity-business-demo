import { useEffect, type ComponentType } from "react";
import { MODELS, getModel } from "./models";
import { landOnModel, useRoute, useSmoothScroll } from "./trinity/kit";
import Home from "./Home";
import Dental from "./sites/Dental";
import CaFirm from "./sites/CaFirm";
import Builder from "./sites/Builder";
import HomeServices from "./sites/HomeServices";

const SITES: Record<string, ComponentType> = { dental: Dental, "ca-firm": CaFirm, builder: Builder, "home-services": HomeServices };

landOnModel(MODELS.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useRoute();
  const m = slug ? getModel(slug) : undefined;
  useEffect(() => {
    document.title = m ? `${m.name} · Business (Prototype) by Trinity Tech` : "Business (Prototype) — business websites by Trinity Tech";
  }, [m]);
  const Site = m ? SITES[m.slug] : null;
  return Site ? <Site key={m!.slug} /> : <Home />;
}
