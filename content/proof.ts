type Kind = 'testimonial' | 'caseStudy' | 'clientLogo' | 'statistic' | 'teamMember' | 'milestone';

export type CaseStudy = {
  client: string;
  problem: string;
  solution: string;
  timeline: string;
  tools: string[];
  result: string;
  quote?: string;
  screenshots?: { src: string; alt: string }[];
};

type RecordBase = { id: string; source: string; permissionNote: string };
type Pending = RecordBase & { verified: false; kind: Kind };
type Approved = RecordBase & { verified: true; text: string; attribution?: string } & (
  | { kind: 'caseStudy'; study: CaseStudy }
  | { kind: Exclude<Kind, 'caseStudy'> }
);
export type Evidence = Pending | Approved;

// Each ID points at an intact original. Never expose unpublished names or quotes in page data.
function register(prefix: string, kind: Kind, lines: (number | string)[], permissionNote: string,
  file = 'content/site.ts', first = 1): Pending[] {
  return lines.map((line, i) => ({
    id: prefix + String(i + first).padStart(2, '0'), kind, verified: false,
    source: '7c39aa7:' + file + ':' + line, permissionNote,
  }));
}

export const proof: Evidence[] = [
  ...register('Q', 'testimonial', ['241-249', '250-257'], 'Attribution belongs to another business. Preserve verbatim in the archive.'),
  ...register('L', 'clientLogo', [48,49,50,51,52,53], 'Missing permission to display the name and mark.'),
  ...register('C', 'caseStudy', ['44-134', '135-190', '191-243'], 'Missing client consent, results evidence and image rights.', 'content/work.ts'),
  ...register('S', 'statistic', [34,35,36,37,41,42,43,44], 'Missing dated evidence and company attribution.'),
  ...register('S', 'statistic', [42], 'Missing evidence of customer relationships.', 'src/content/home.ts', 9),
  ...register('T', 'teamMember', [309,310,311,312,313,314,315,316], 'Confirm affiliation and profile consent.'),
  ...register('M', 'milestone', ['320-324','325-329','330-334','335-339'], 'Company history needs dated records.'),
];

export function verifiedOnly(records: Evidence[]) {
  return records.filter((item): item is Approved => item.verified === true);
}

export const publishedProof = verifiedOnly(proof);
export const publishedCases = publishedProof.flatMap(item =>
  item.kind === 'caseStudy' ? [{ id: item.id, ...item.study }] : []
);
