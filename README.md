# Electricity Grid Compliance Research — Project Structure

Research title:
**From Technical Standards to Enforceable Legal Obligations: A Comparative Assessment of Electricity Grid Compliance in Nepal, India and the European Union**

This project directory is designed for Linux Mint. It separates primary legal sources, technical standards, institutional analysis, enforcement evidence and comparative findings.

## Folder guide

- `00_Project_Admin/` — research plan, decisions, timeline and project notes.
- `01_Legal_Sources/` — official Acts, regulations, Grid Codes, amendments and legal provisions, separated by jurisdiction.
- `02_Technical_Standards/` — technical requirements extracted from each jurisdiction.
- `03_Institutional_Analysis/` — regulator, system operator and standard-setting responsibility mapping.
- `04_Enforcement_Evidence/` — documented compliance cases, investigations, directions, sanctions and appeals.
- `05_Comparative_Analysis/` — cross-jurisdiction matrices, gap analysis and scoring.
- `06_Research_Methodology/Flowcharts/` — Mermaid flowcharts and methodology notes.
- `07_Literature_Review/` — journal papers, books, reports and annotated bibliography.
- `08_Drafts/` — working manuscript drafts.
- `09_Final_Submission/` — final paper, figures, tables and submission materials.
- `10_Data_Exports/` — clean CSV exports and analysis outputs.

## Suggested Linux Mint workflow

1. Extract this ZIP into your Documents folder.
2. Open the extracted folder in VS Code, or use LibreOffice Calc for CSV templates.
3. Keep downloaded source documents in the matching jurisdiction folder.
4. Record the exact document title, version/date, article or clause, page and official URL for every extracted claim.
5. Do not treat a technical requirement as legally enforceable until you have verified its legal basis and binding status.
6. Separate the existence of enforcement powers from evidence that those powers have actually been used.

## Open the project in a terminal

From the folder where you extracted it:

```bash
cd Grid_Compliance_Research_Mint
code .
```

If `code` is not installed, open the folder using the file manager or run:

```bash
xdg-open .
```

## Mermaid flowcharts

The `.mmd` files can be viewed in VS Code with a Mermaid preview extension, or pasted into a Mermaid-compatible editor. They are editable source files, not static images.

## Important research discipline

- Prefer official legislation and regulator publications.
- Record amendments and commencement dates.
- Use one row per provision or technical requirement.
- Cite the exact clause/article and page.
- Mark unavailable evidence as `Not located` rather than assuming no violation or no enforcement.
- Keep legal analysis, technical analysis and empirical enforcement evidence distinct.
