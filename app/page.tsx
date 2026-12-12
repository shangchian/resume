import ResumeBuilder from "./resume-builder";
import { getResumeView, type ResumeQuery } from "./resume-view";
import { getYuchenMetadata } from "./yuchen-manager";

type PageProps = { searchParams: Promise<ResumeQuery> };

export async function generateMetadata({ searchParams }: PageProps) {
  const { edition } = getResumeView(await searchParams);
  return edition ? getYuchenMetadata(edition) : {};
}

export default async function Home({ searchParams }: PageProps) {
  const view = getResumeView(await searchParams, true);
  return <ResumeBuilder key={view.edition ?? view.initialResumeMode} {...view} />;
}
