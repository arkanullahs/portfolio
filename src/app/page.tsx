import { Suspense } from "react";
import { About } from "@/components/about";
import { Achievements } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { ContributionGraph } from "@/components/contribution-graph";
import { Flagship } from "@/components/flagship";
import { Hero } from "@/components/hero";
import { LiquidBackground } from "@/components/liquid-background";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { Stack } from "@/components/stack";
import { Strengths } from "@/components/strengths";
import { getGitHubStats } from "@/lib/github";
import { site } from "@/config/site";
import { paidProjects, sideProjects } from "@/config/projects";

async function GitHubActivity() {
    const gh = await getGitHubStats(site.githubLogin);
    return <ContributionGraph gh={gh} />;
}

export default function HomePage() {
    return (
        <main className="relative min-h-screen">
            <LiquidBackground />
            <Nav />
            <Hero />
            <Flagship />
            <Projects id="work" title="Paid work" projects={paidProjects} />
            <Projects id="side-projects" title="Side projects" projects={sideProjects} />
            <Strengths />
            {process.env.GITHUB_TOKEN && (
                <Suspense fallback={
                    <div role="status" className="mx-auto my-4 grid min-h-40 max-w-3xl place-items-center text-sm text-[var(--text-muted)]">
                        Loading GitHub activity…
                    </div>
                }>
                    <GitHubActivity />
                </Suspense>
            )}
            <About />
            <Stack />
            <Achievements />
            <Contact />
        </main>
    );
}
