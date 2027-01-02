import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseLocalizedText } from "@/lib/json-field";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { PILLAR_COLORS } from "@/lib/pillar-colors";
import type { ProjectPillar } from "@/lib/enums";
import { ConfirmDeleteForm } from "@/components/admin/confirm-delete-form";
import { ProjectScheduleFields } from "@/components/admin/project-schedule-fields";
import { formatDateRange, isUpcoming } from "@/lib/project-dates";
import {
  createProject,
  addProjectPhotos,
  deleteProject,
  deleteProjectPhoto,
} from "@/lib/actions/content-actions";

const PROJECT_PILLARS = [
  { value: "BUSINESS_ENTREPRENEURSHIP", label: "Business & Entrepreneurship" },
  { value: "INTERNATIONAL_COOPERATION", label: "International Cooperation" },
  { value: "INDIVIDUAL_DEVELOPMENT", label: "Individual Development" },
  { value: "COMMUNITY_IMPACT", label: "Community Impact" },
] as const;

export default async function AdminProjectsPage() {
  const currentUser = await getCurrentUser();
  if (!hasRole(currentUser, ["SUPER_ADMIN", "ADMIN"])) notFound();

  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    include: { photos: { orderBy: [{ year: "desc" }, { sortOrder: "asc" }] } },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-brand-navy">Projects</h1>

      <Card>
        <CardHeader>
          <CardTitle>Projects</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <form action={createProject} encType="multipart/form-data" className="space-y-3">
            <input
              name="titleEn"
              placeholder="Title (English)"
              required
              className="flex h-10 w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            />
            <textarea
              name="summaryEn"
              placeholder="Summary (English)"
              required
              rows={2}
              className="flex w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-sm text-brand-navy/70">
              Cover image (shown on project cards — not part of the activity photos)
              <input name="cover" type="file" accept="image/*" className="text-sm" />
            </label>
            <label className="flex items-center gap-2 text-sm text-brand-navy/70">
              Partner logos
              <input name="partnerLogos" type="file" accept="image/*" multiple className="text-sm" />
            </label>
            <label className="flex items-center gap-2 text-sm text-brand-navy/70">
              Impact report (PDF or image)
              <input name="impactReport" type="file" accept="image/*,application/pdf" className="text-sm" />
            </label>
            <label className="flex items-center gap-2 text-sm text-brand-navy/70">
              JCI Pillar
              <select
                name="pillar"
                defaultValue="COMMUNITY_IMPACT"
                className="flex h-10 w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
              >
                {PROJECT_PILLARS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <ProjectScheduleFields />
            <Button type="submit" size="sm">Add Project</Button>
          </form>

          <ul className="space-y-2">
            {projects.map((project) => {
              const title = parseLocalizedText(project.title);
              const pillarLabel =
                PROJECT_PILLARS.find((p) => p.value === project.pillar)?.label ?? project.pillar;
              const years = [...new Set(project.photos.map((p) => p.year))].sort((a, b) => b - a);
              return (
                <li key={project.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border px-3 py-2 text-sm">
                  <div>
                    <span className="font-medium text-brand-navy">{title.en}</span>
                    <span className="ml-2 text-xs text-brand-navy/50">
                      {project.coverUrl ? "Cover set" : "No cover"} ·{" "}
                      {project.photos.length > 0
                        ? `${project.photos.length} activity photo${project.photos.length === 1 ? "" : "s"} · ${years.join(", ")}`
                        : "No activity photos yet"}
                    </span>
                    {project.startDate && (
                      <span className="mt-0.5 block text-xs text-brand-navy/60">
                        {formatDateRange(project.startDate, project.endDate, "en")}
                        {project.location && ` · ${project.location}`}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {isUpcoming(project.startDate, project.endDate) && (
                      <Badge className="border-transparent bg-brand-blue/10 text-brand-blue">Upcoming</Badge>
                    )}
                    <Badge variant="outline" className={PILLAR_COLORS[project.pillar as ProjectPillar].badgeClassName}>
                      {pillarLabel}
                    </Badge>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/admin/content/projects/${project.id}/edit`}>Edit</Link>
                    </Button>
                    <ConfirmDeleteForm
                      action={deleteProject}
                      id={project.id}
                      confirmMessage={`Delete the project "${title.en}"? This cannot be undone.`}
                    />
                  </div>
                </li>
              );
            })}
            {projects.length === 0 && (
              <p className="py-4 text-center text-sm text-brand-navy/50">No projects yet.</p>
            )}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Activity Photos</CardTitle>
          <CardDescription>
            Upload a project&rsquo;s activity photos, tagged by year — visitors pick the year from a dropdown on the project page. These are separate from the cover image, which is set when adding or editing the project. Photos show in 4:3 landscape frames; landscape photos (e.g. 2048×1365) work best, and other shapes are cropped to fit.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form action={addProjectPhotos} encType="multipart/form-data" className="grid gap-3 sm:grid-cols-3">
            <label className="flex h-10 items-center text-sm text-brand-navy/70 sm:col-span-1">
              <select
                name="projectId"
                required
                className="flex h-10 w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
              >
                <option value="">Select a project...</option>
                {projects.map((project) => {
                  const title = parseLocalizedText(project.title);
                  return (
                    <option key={project.id} value={project.id}>
                      {title.en}
                    </option>
                  );
                })}
              </select>
            </label>
            <input
              name="year"
              type="number"
              placeholder="Year (e.g. 2024)"
              required
              className="flex h-10 w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm"
            />
            <label className="flex h-10 items-center gap-2 text-sm text-brand-navy/70">
              Photos
              <input name="photos" type="file" accept="image/*" multiple required className="text-sm" />
            </label>
            <div className="sm:col-span-3">
              <Button type="submit" size="sm">Add Photos</Button>
            </div>
          </form>

          {projects.some((p) => p.photos.length > 0) && (
            <div className="space-y-2 border-t border-border pt-4">
              {projects.filter((p) => p.photos.length > 0).map((project) => {
                const title = parseLocalizedText(project.title);
                const photosByYear = new Map<number, typeof project.photos>();
                for (const photo of project.photos) {
                  photosByYear.set(photo.year, [...(photosByYear.get(photo.year) ?? []), photo]);
                }
                return (
                  <details key={project.id} className="group rounded-xl border border-border px-3 py-2">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-sm">
                      <span className="font-medium text-brand-navy">{title.en}</span>
                      <span className="text-xs text-brand-navy/50">
                        {project.photos.length} photo{project.photos.length === 1 ? "" : "s"}
                        <span className="ml-2 text-brand-navy/30 group-open:hidden">show ▾</span>
                        <span className="ml-2 hidden text-brand-navy/30 group-open:inline">hide ▴</span>
                      </span>
                    </summary>
                    <div className="mt-3 space-y-4">
                      {[...photosByYear.entries()].map(([year, photos]) => (
                        <div key={year} className="space-y-2 border-t border-border pt-3 first:border-t-0 first:pt-0">
                          <Badge variant="outline" className="border-brand-navy/20 text-brand-navy/70">
                            {year} · {photos.length} photo{photos.length === 1 ? "" : "s"}
                          </Badge>
                          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                            {photos.map((photo) => (
                              <li key={photo.id} className="group/photo relative overflow-hidden rounded-lg border border-border">
                                {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail of an uploaded file */}
                                <img
                                  src={photo.url}
                                  alt={`${title.en} activity photo, ${year}`}
                                  className="aspect-[4/3] w-full object-cover"
                                />
                                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover/photo:opacity-100">
                                  <ConfirmDeleteForm
                                    action={deleteProjectPhoto}
                                    id={photo.id}
                                    confirmMessage="Delete this photo?"
                                  />
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
