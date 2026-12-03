# Graph Report - src  (2026-12-04)

## Corpus Check
- 40 files · ~22,524 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .ico 1)

## Summary
- 173 nodes · 454 edges · 8 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `855e164f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout.tsx
- Contact.tsx
- ref_lucide_react
- ref_react
- formValidation.ts
- data.ts
- KatanaScene.tsx
- assetPreloader.ts

## God Nodes (most connected - your core abstractions)
1. `useLenis()` - 13 edges
2. `prefersReducedMotion()` - 13 edges
3. `Home()` - 11 edges
4. `useResumeModal()` - 9 edges
5. `Contact()` - 8 edges
6. `RootLayout()` - 7 edges
7. `KatanaModel()` - 7 edges
8. `FormTextarea` - 7 edges
9. `profile` - 7 edges
10. `Certification` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `Contact()`  [EXTRACTED]
  portfolio-next/src/app/page.tsx → portfolio-next/src/components/sections/Contact.tsx
- `Home()` --calls--> `HeroScrollytelling()`  [EXTRACTED]
  portfolio-next/src/app/page.tsx → portfolio-next/src/components/sections/HeroScrollytelling.tsx
- `Home()` --calls--> `ProjectsSlider()`  [EXTRACTED]
  portfolio-next/src/app/page.tsx → portfolio-next/src/components/sections/ProjectsSlider.tsx
- `Home()` --calls--> `Skills()`  [EXTRACTED]
  portfolio-next/src/app/page.tsx → portfolio-next/src/components/sections/Skills.tsx
- `Home()` --calls--> `LoadingScreen()`  [EXTRACTED]
  portfolio-next/src/app/page.tsx → portfolio-next/src/components/ui/LoadingScreen.tsx

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "layout.tsx"
Cohesion: 0.19
Nodes (12): inter, jetbrainsMono, metadata, RootLayout(), Footer(), Navbar(), LenisContext, SmoothScroll() (+4 more)

### Community 1 - "Contact.tsx"
Cohesion: 0.14
Nodes (24): Contact(), FormButton, FormButtonProps, FormInput, FormInputProps, FormTextarea, FormTextareaProps, useAutoResize() (+16 more)

### Community 2 - "ref_lucide_react"
Cohesion: 0.46
Nodes (5): GithubIcon(), ProjectsSlider(), CinematicDialog(), CinematicDialogProps, Project

### Community 3 - "ref_react"
Cohesion: 0.17
Nodes (16): Home(), About(), Certifications(), Experience(), KatanaScene, KatanaSkills(), ProfileHero(), CertificateCard() (+8 more)

### Community 4 - "formValidation.ts"
Cohesion: 0.14
Nodes (9): checkRateLimit(), POST(), rateLimitMap, ContactFormData, ContactFormInput, contactFormSchema, FieldState, FormStatus (+1 more)

### Community 5 - "data.ts"
Cohesion: 0.17
Nodes (16): metadata, ResumePage(), PrintResumeButton(), certifications, coreCompetencies, education, experiences, profile (+8 more)

### Community 6 - "KatanaScene.tsx"
Cohesion: 0.14
Nodes (18): Skills(), analyzeBladeProfile(), bladeProfileCache, creasedBladeCache, getBladeMaterial(), getCreasedBladeGeometry(), getStaticMaterials(), KatanaModel() (+10 more)

### Community 7 - "assetPreloader.ts"
Cohesion: 0.22
Nodes (14): HeroScrollytelling(), LoadingScreen(), blobBank, fetchFrameBlob(), fetchUrlWithProgress(), getCachedFrameBlob(), getHeroFrameUrl(), HERO_FRAME_COUNT (+6 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLenis()` connect `layout.tsx` to `ref_lucide_react`, `ref_react`, `data.ts`, `assetPreloader.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Contact.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14260249554367202 - nodes in this community are weakly interconnected._
- **Why does `contactFormSchema` connect `formValidation.ts` to `Contact.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `formValidation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14166666666666666 - nodes in this community are weakly interconnected._
- **Should `KatanaScene.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._