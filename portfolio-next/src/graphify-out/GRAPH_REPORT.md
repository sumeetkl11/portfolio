# Graph Report - src  (2026-12-18)

## Corpus Check
- 45 files · ~27,960 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .ico 1)

## Summary
- 161 nodes · 326 edges · 13 communities (8 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62d99275`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout.tsx
- FormTextarea.tsx
- ref_react
- Certifications.tsx
- formValidation.ts
- data.ts
- KatanaScene.tsx
- assetPreloader.ts
- [id]/page.tsx
- resume/page.tsx
- Navbar.tsx
- ResumeModal.tsx
- Experience.tsx

## God Nodes (most connected - your core abstractions)
1. `KatanaModel()` - 7 edges
2. `profile` - 6 edges
3. `Project` - 6 edges
4. `fetchFrameBlob()` - 6 edges
5. `runTier0PriorityPreload()` - 6 edges
6. `startTier1BackgroundPreload()` - 6 edges
7. `projects` - 5 edges
8. `Skill` - 5 edges
9. `getHeroFrameUrl()` - 5 edges
10. `experiences` - 4 edges

## Surprising Connections (you probably didn't know these)
- `ProjectPreviewBoxProps` --references--> `Project`  [EXTRACTED]
  components/projects/ProjectPreviewBox.tsx → types/index.ts
- `CinematicDialogProps` --references--> `Project`  [EXTRACTED]
  components/ui/CinematicDialog.tsx → types/index.ts
- `KatanaModelProps` --references--> `Skill`  [EXTRACTED]
  components/ui/KatanaModel.tsx → types/index.ts
- `KatanaSceneProps` --references--> `Skill`  [EXTRACTED]
  components/ui/KatanaScene.tsx → types/index.ts
- `ProjectDetailPage()` --calls--> `ProjectPreviewBox()`  [EXTRACTED]
  app/projects/[id]/page.tsx → components/projects/ProjectPreviewBox.tsx

## Import Cycles
- None detected.

## Communities (13 total, 5 thin omitted)

### Community 0 - "layout.tsx"
Cohesion: 0.22
Nodes (6): inter, jetbrainsMono, metadata, RootLayout(), Navbar(), ResumeModal()

### Community 3 - "Certifications.tsx"
Cohesion: 0.33
Nodes (4): Certifications(), CertificateModal(), CertificateModalProps, Certification

### Community 4 - "formValidation.ts"
Cohesion: 0.10
Nodes (5): checkRateLimit(), POST(), rateLimitMap, Contact(), useRateLimitTimer()

### Community 5 - "data.ts"
Cohesion: 0.23
Nodes (11): ProjectPreviewBoxProps, CinematicDialogProps, katanaSkills, techMarqueeItems, CoreCompetency, Education, Experience, KatanaSkill (+3 more)

### Community 6 - "KatanaScene.tsx"
Cohesion: 0.15
Nodes (17): analyzeBladeProfile(), bladeProfileCache, creasedBladeCache, getBladeMaterial(), getCreasedBladeGeometry(), getStaticMaterials(), KatanaModel(), KatanaModelProps (+9 more)

### Community 7 - "assetPreloader.ts"
Cohesion: 0.20
Nodes (16): HeroScrollytelling(), LoadingScreen(), ASSET_BASE_URL, blobBank, fetchFrameBlob(), fetchUrlWithProgress(), getAssetUrl(), getCachedFrameBlob() (+8 more)

### Community 8 - "[id]/page.tsx"
Cohesion: 0.17
Nodes (11): ProjectDetailPage(), ProjectPageProps, ProjectPreviewBox(), ReadmeRenderer(), ReadmeRendererProps, renderInline(), resolveRawImageUrl(), resolveUrl() (+3 more)

### Community 9 - "resume/page.tsx"
Cohesion: 0.27
Nodes (4): metadata, ResumePage(), ResumeViewToggle(), ResumeViewToggleProps

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `profile` connect `Navbar.tsx` to `resume/page.tsx`, `ResumeModal.tsx`, `formValidation.ts`, `data.ts`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `formValidation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09782608695652174 - nodes in this community are weakly interconnected._