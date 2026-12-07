import portfolioDataRaw from "./portfolioData.json";
import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = portfolioDataRaw as PortfolioData;

export const assetUrl = (path: string): string => `/${path.replace(/^\/?/, "")}`;

export const projectThumbnail = (videoId: string | null): string =>
  videoId ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` : "";
