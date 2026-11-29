import { Request, Response, NextFunction } from 'express';
import { store } from '../db/store';
import { DEPARTMENT_CADRE_SUMMARY } from '../data/facultyRoster';
import { OrganizationalContext, PromptEnhancementResult } from '../../src/types';

// Extended Express Request to attach prompt enhancement
export interface EnhancedChatRequest extends Request {
  promptEnhancement?: PromptEnhancementResult;
}

export class PromptEnhancer {
  // Helper to normalize phonetic variations and common Indian academic abbreviations
  private normalizePhonetic(str: string): string {
    const trimmed = str.toLowerCase().replace(/[^\w\s]/g, ' ').trim();
    if (trimmed.length <= 3) return trimmed; // Never collapse short acronyms like eee, cse, ece
    return trimmed
      .replace(/oo+/g, 'o')
      .replace(/ee+/g, 'i')
      .replace(/aa+/g, 'a')
      .replace(/ii+/g, 'i')
      .replace(/uu+/g, 'u')
      .replace(/sh+/g, 'sh')
      .replace(/th+/g, 'th')
      .replace(/ph/g, 'f')
      .replace(/ck/g, 'k')
      .replace(/(\w)\1+/g, '$1')
      .trim();
  }

  // Levenshtein / fuzzy string distance for names and ranks
  private isFuzzyMatch(word1: string, word2: string): boolean {
    if (word1 === word2) return true;
    if (Math.abs(word1.length - word2.length) > 2) return false;
    const l1 = word1.length;
    const l2 = word2.length;
    if (l1 < 3 || l2 < 3) return false;

    let row = Array.from({ length: l2 + 1 }, (_, i) => i);
    for (let i = 1; i <= l1; i++) {
      let newRow = [i];
      for (let j = 1; j <= l2; j++) {
        const cost = word1[i - 1] === word2[j - 1] ? 0 : 1;
        newRow[j] = Math.min(row[j] + 1, newRow[j - 1] + 1, row[j - 1] + cost);
      }
      row = newRow;
    }
    const dist = row[l2];
    const maxAllowedDist = l2 <= 4 ? 1 : 2;
    return dist <= maxAllowedDist;
  }

  private queryFuzzyContains(query: string, target: string): boolean {
    const qLower = query.toLowerCase();
    const tLower = target.toLowerCase();
    if (qLower.includes(tLower)) return true;

    const qPhonetic = this.normalizePhonetic(query);
    const tPhonetic = this.normalizePhonetic(target);
    if (qPhonetic.includes(tPhonetic)) return true;

    const words = qLower.split(/\s+/).filter(w => w.length >= 3);
    for (const w of words) {
      if (this.isFuzzyMatch(w, tLower)) return true;
      if (this.isFuzzyMatch(this.normalizePhonetic(w), tPhonetic)) return true;
    }
    return false;
  }

  /**
   * 1. Detect Organizational Context
   * Analyzes user query against the institutional database of departments,
   * leadership, faculty cadres (Professors, Associate Professors, Assistant Professors),
   * and administrative units.
   */
  public detectOrganizationalContext(
    query: string,
    history: { sender: 'user' | 'assistant'; text: string }[] = []
  ): OrganizationalContext {
    const qLower = query.toLowerCase().trim();
    const allDepts = store.getDepartments();
    const allFaculty = store.getFaculty();
    const allAdmin = store.getAdministration();

    // Context from recent conversation if user asks "his/her" or "that department"
    const recentHistoryText = history.slice(-3).map(h => h.text.toLowerCase()).join(' ');
    const combinedContext = `${recentHistoryText} ${qLower}`;

    // A. Detect Negative Constraints
    const omitWhereToSearch = 
      /\b(not|dont|don't|no|exclude|without|never|avoid|skip)\b.*?\b(where|search|find|locate|how\s+to\s+search|location|portal|directory|instructions)\b/i.test(qLower) ||
      /\b(where\s+to\s+search|where\s+to\s+find|how\s+to\s+search)\b.*?\b(not|no)\b/i.test(qLower) ||
      qLower.includes('not where') ||
      qLower.includes('not search') ||
      qLower.includes('dont search') ||
      qLower.includes("don't search") ||
      qLower.includes('without where');

    const excludedDepartments: string[] = [];
    const negMatch = qLower.match(/not\s+(cse|ece|eee|it|mechanical|civil|aeronautical|mba|hs)/gi);
    if (negMatch) {
      for (const m of negMatch) {
        excludedDepartments.push(m.replace(/not\s+/i, '').trim());
      }
    }

    // B. Detect Academic Hierarchy Cadre
    let targetCadre: string | undefined = undefined;
    if (/\b(assistant\s+professors?|asst\.?\s*profs?)\b/i.test(qLower)) {
      targetCadre = 'Assistant Professor';
    } else if (/\b(associate\s+professors?|assoc\.?\s*profs?)\b/i.test(qLower)) {
      targetCadre = 'Associate Professor';
    } else if (/\b(professors?|full\s+professors?)\b/i.test(qLower) && !/\b(associate|assistant)\b/i.test(qLower)) {
      targetCadre = 'Professor';
    } else if (/\b(hod|hods|head\s+of\s+departments?|department\s+heads?)\b/i.test(qLower)) {
      targetCadre = 'HOD';
    } else if (/\b(deputy\s+head|deputy)\b/i.test(qLower)) {
      targetCadre = 'Deputy Head';
    } else if (/\b(dean|deans)\b/i.test(qLower)) {
      targetCadre = 'Dean';
    } else if (/\b(principal|vice\s+principal|coe|controller\s+of\s+examinations?)\b/i.test(qLower)) {
      targetCadre = 'Executive Leadership';
    } else if (/\b(cadre|cadres|faculty\s+strength|teaching\s+staff|how\s+many\s+professors|all\s+professors)\b/i.test(qLower)) {
      targetCadre = 'All Academic Cadres';
    }

    // C. Detect Target Department
    let detectedDept: typeof allDepts[0] | undefined = undefined;
    const isGeneralConcept = 
      /^(what is|what are|explain|define|how does|how do|difference between|why do we use|introduction to|overview of|can you explain)\b/i.test(qLower) &&
      !/\b(iare|college|campus|admission|fee|seat|intake|cutoff|placement|faculty|hod|professor|cabin|room|phone|email|samvidha|attendance|regulation|r20|r22|r24|exam|hostel|bus|transport|library|curriculum|syllabus)\b/i.test(qLower);

    for (const d of allDepts) {
      const codeLower = d.code.toLowerCase();
      const shortLower = d.shortName.toLowerCase();
      const nameLower = d.name.toLowerCase();

      if (d.id === 'dept-cse-aiml' && !isGeneralConcept && (this.queryFuzzyContains(qLower, 'aiml') || this.queryFuzzyContains(qLower, 'ai&ml') || this.queryFuzzyContains(qLower, 'ai & ml') || (qLower.includes('artificial intelligence') && (qLower.includes('department') || qLower.includes('branch') || qLower.includes('b.tech') || qLower.includes('faculty') || qLower.includes('hod'))) || /\bcse\s*[\(\-]?\s*ai/i.test(qLower))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-cse-ds' && !isGeneralConcept && (this.queryFuzzyContains(qLower, 'data science') || this.queryFuzzyContains(qLower, 'cseds') || this.queryFuzzyContains(qLower, 'cse-ds') || /\bcse\s*[\(\-]?\s*ds/i.test(qLower))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-cse' && (/\bcse\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'computer science')) && !qLower.includes('aiml') && !qLower.includes('ai&ml') && !qLower.includes('data science')) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-it' && (/\b(information technology|b\.?tech it|it department|it dept|it branch)\b/i.test(qLower) || (/\bIT\b/.test(query) && !/\b(it work|it is|is it|about it|with it|find it|does it)\b/i.test(qLower)))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-ece' && (/\bece\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'electronics'))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-eee' && (/\beee\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'electrical'))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-me' && (/\b(mechanical|mech|b\.?tech me|me department|me dept|me branch)\b/i.test(qLower) || (/\bME\b/.test(query) && !/\b(tell me|give me|help me|for me|with me|show me)\b/i.test(qLower)))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-ce' && (/\b(ce|civil)\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'civil') || this.queryFuzzyContains(qLower, 'structures') || this.queryFuzzyContains(qLower, 'sri ramya') || this.queryFuzzyContains(qLower, 'anand goud') || this.queryFuzzyContains(qLower, 'venu malagavelli') || this.queryFuzzyContains(qLower, 'ramya swetha'))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-ae' && !isGeneralConcept && (/\b(ae|aero)\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'aeronautical') || this.queryFuzzyContains(qLower, 'aerospace'))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-mba' && (/\bmba\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'management'))) {
        detectedDept = d;
        break;
      } else if (d.id === 'dept-hs' && (/\b(h&s|hs)\b/i.test(qLower) || this.queryFuzzyContains(qLower, 'humanities') || this.queryFuzzyContains(qLower, 'sciences'))) {
        detectedDept = d;
        break;
      } else if (!isGeneralConcept && this.queryFuzzyContains(qLower, nameLower)) {
        detectedDept = d;
        break;
      }
    }

    // D. Detect Matched Personnel (Faculty & Administration with Fuzzy Matching)
    const matchedPersonnel: NonNullable<OrganizationalContext['matchedPersonnel']> = [];

    // 1. Search Administration
    for (const a of allAdmin) {
      const cleanName = a.name.toLowerCase().replace(/dr\.?|mr\.?|ms\.?|prof\.?/gi, '').replace(/\b[a-z]\.\s*/gi, '').trim();
      const tokens = cleanName.split(/\s+/).filter(t => t.length > 2);
      const matchesAllTokens = tokens.length > 1 && tokens.every(tok => this.queryFuzzyContains(qLower, tok));
      const matchesFullName = cleanName.length > 3 && this.queryFuzzyContains(qLower, cleanName);
      const matchesOffice = this.queryFuzzyContains(qLower, a.office) || this.queryFuzzyContains(qLower, a.designation);

      if (matchesAllTokens || matchesFullName || (tokens.length === 1 && this.queryFuzzyContains(qLower, tokens[0]))) {
        matchedPersonnel.push({
          name: a.name,
          designation: a.designation,
          officeOrDepartment: a.office,
          email: a.email,
          phone: a.phone ? `${a.phone}${a.extension ? ` (Ext: ${a.extension})` : ''}` : undefined,
          cabinOrOffice: a.location,
          type: 'Administration'
        });
      } else if (matchesOffice && !matchedPersonnel.some(p => p.name === a.name)) {
        matchedPersonnel.push({
          name: a.name,
          designation: a.designation,
          officeOrDepartment: a.office,
          email: a.email,
          phone: a.phone ? `${a.phone}${a.extension ? ` (Ext: ${a.extension})` : ''}` : undefined,
          cabinOrOffice: a.location,
          type: 'Administration'
        });
      }
    }

    // 2. Search Faculty (Skip on general conceptual questions)
    if (!isGeneralConcept) {
      for (const f of allFaculty) {
        const cleanFacName = f.name.toLowerCase().replace(/dr\.?|prof\.?|mr\.?|ms\.?/gi, '').replace(/\b[a-z]\.\s*/gi, '').trim();
        const tokens = cleanFacName.split(/\s+/).filter(t => t.length >= 3);
        const matchesAllTokens = tokens.length > 1 && tokens.every(tok => this.queryFuzzyContains(qLower, tok));
        const matchesFullName = cleanFacName.length >= 3 && this.queryFuzzyContains(qLower, cleanFacName);
        const matchesAnyToken = (tokens.length === 1 && this.queryFuzzyContains(qLower, tokens[0])) || this.queryFuzzyContains(qLower, f.name.toLowerCase());

        if (matchesAllTokens || matchesFullName || matchesAnyToken) {
          if (!matchedPersonnel.some(p => p.name === f.name)) {
            matchedPersonnel.push({
              name: f.name,
              designation: f.designation,
              officeOrDepartment: f.departmentName,
              email: f.email,
              phone: f.phone,
              cabinOrOffice: f.roomOffice,
              qualifications: f.qualifications,
              type: 'Faculty'
            });

            // Infer department if not already detected
            if (!detectedDept) {
              detectedDept = allDepts.find(d => d.id === f.departmentId);
            }
          }
        }
      }
    }

    // E. Determine Cadre Counts
    let cadreCounts: OrganizationalContext['cadreCounts'] = undefined;
    if (detectedDept) {
      const summary = DEPARTMENT_CADRE_SUMMARY[detectedDept.id];
      if (summary) {
        cadreCounts = {
          professorsCount: summary.professorsCount,
          associateProfessorsCount: summary.associateProfessorsCount,
          assistantProfessorsCount: summary.assistantProfessorsCount,
          totalFaculty: summary.totalFaculty
        };
      }
    } else {
      // Institutional Aggregate: 39 Professors, 76 Assoc, 187 Asst = 302 Total
      cadreCounts = {
        professorsCount: 39,
        associateProfessorsCount: 76,
        assistantProfessorsCount: 187,
        totalFaculty: 302
      };
    }

    // F. Determine Hierarchy Level
    let hierarchyLevel: string | undefined = undefined;
    if (matchedPersonnel.some(p => p.type === 'Administration' && (p.designation.includes('Principal') || p.designation.includes('COE')))) {
      hierarchyLevel = 'Institutional Executive';
    } else if (targetCadre === 'Dean' || matchedPersonnel.some(p => p.designation.toLowerCase().includes('dean'))) {
      hierarchyLevel = 'Institutional Executive (Deans)';
    } else if (targetCadre === 'HOD' || matchedPersonnel.some(p => p.designation.toLowerCase().includes('head'))) {
      hierarchyLevel = 'Department Head (HOD)';
    } else if (targetCadre === 'Professor' || targetCadre === 'Associate Professor') {
      hierarchyLevel = 'Senior Academic Faculty';
    } else if (targetCadre === 'Assistant Professor') {
      hierarchyLevel = 'Cadre Teaching Staff';
    } else if (detectedDept) {
      hierarchyLevel = 'Academic Department Roster';
    }

    // G. Determine Query Intent
    let queryIntent: OrganizationalContext['queryIntent'] = 'general';
    if (matchedPersonnel.length > 0) {
      queryIntent = 'person_profile';
    } else if (targetCadre === 'All Academic Cadres' || qLower.includes('how many') || qLower.includes('cadre') || (qLower.includes('professor') && qLower.includes('assistant'))) {
      queryIntent = 'cadre_roster';
    } else if (detectedDept && !qLower.includes('attendance') && !qLower.includes('regulation')) {
      queryIntent = 'department_overview';
    } else if (qLower.includes('attendance') || qLower.includes('condonation') || qLower.includes('r20') || qLower.includes('r22') || qLower.includes('credit')) {
      queryIntent = 'attendance_regulations';
    }

    return {
      targetCadre,
      departmentId: detectedDept?.id,
      departmentName: detectedDept?.name,
      departmentCode: detectedDept?.code,
      cadreCounts,
      matchedPersonnel: matchedPersonnel.length > 0 ? matchedPersonnel : undefined,
      hierarchyLevel,
      queryIntent,
      negativeConstraints: {
        omitWhereToSearch,
        excludedDepartments: excludedDepartments.length > 0 ? excludedDepartments : undefined
      }
    };
  }

  /**
   * 2. Enhance Prompt
   * Enriches the user prompt with explicit organizational hierarchy, verified cadre counts,
   * disambiguated personnel records, and strict formatting directives.
   */
  public enhancePrompt(
    query: string,
    history: { sender: 'user' | 'assistant'; text: string }[] = []
  ): PromptEnhancementResult {
    const orgContext = this.detectOrganizationalContext(query, history);
    const directives: string[] = [];
    const contextLines: string[] = [];

    // Build Organizational Context Header
    contextLines.push(`[ORGANIZATIONAL CONTEXT DETECTED BY PROMPT ENHANCER]`);
    if (orgContext.departmentName) {
      contextLines.push(`- Academic Department: ${orgContext.departmentName} (${orgContext.departmentCode || ''})`);
    }
    if (orgContext.targetCadre) {
      contextLines.push(`- Target Academic Cadre: ${orgContext.targetCadre}`);
    }
    if (orgContext.hierarchyLevel) {
      contextLines.push(`- Institutional Hierarchy Level: ${orgContext.hierarchyLevel}`);
    }
    if (orgContext.cadreCounts) {
      contextLines.push(
        `- Verified Faculty Cadre Strength: ${orgContext.cadreCounts.professorsCount} Professors, ${orgContext.cadreCounts.associateProfessorsCount} Associate Professors, ${orgContext.cadreCounts.assistantProfessorsCount} Assistant Professors (Total: ${orgContext.cadreCounts.totalFaculty})`
      );
    }
    if (orgContext.matchedPersonnel && orgContext.matchedPersonnel.length > 0) {
      contextLines.push(`- Verified Institutional Personnel:`);
      for (const p of orgContext.matchedPersonnel) {
        contextLines.push(`  * ${p.name}: ${p.designation} (${p.officeOrDepartment}) | Email: ${p.email} | Location: ${p.cabinOrOffice || 'Campus'}`);
      }
    }

    // Directives for LLM Precision
    directives.push(`1. ACADEMIC HIERARCHY ORDER: Strictly group faculty in canonical institutional hierarchy (1. Professors ➔ 2. Associate Professors ➔ 3. Assistant Professors).`);
    directives.push(`2. STATISTICAL PRECISION: Always cite exact verified faculty cadre numbers (never estimate or round counts).`);
    directives.push(`3. VERIFIED CREDENTIALS: Use official @iare.ac.in emails, physical cabin rooms, and verified qualifications.`);

    if (orgContext.negativeConstraints.omitWhereToSearch) {
      directives.push(`4. NEGATIVE CONSTRAINT STRICTLY ENFORCED: User requested NOT to explain where or how to search. Omit all application directory navigation and campus search instructions.`);
    }

    if (orgContext.matchedPersonnel?.some(p => p.name.includes('Ashok Babu'))) {
      directives.push(`5. DISAMBIGUATION RULE: Dr. P. Ashok Babu is Dean - IQAC & Professor of ECE. If distinguished from Dr. P. Ashok Kumar (Associate Professor, ECE), clearly note the difference.`);
    }

    // Build Enhanced Query
    let enhancedQuery = query;
    if (orgContext.matchedPersonnel && orgContext.matchedPersonnel.length > 0) {
      const primaryPerson = orgContext.matchedPersonnel[0];
      if (orgContext.negativeConstraints.omitWhereToSearch) {
        enhancedQuery = `[Academic Hierarchy Query: ${primaryPerson.name}, ${primaryPerson.designation} in ${primaryPerson.officeOrDepartment}. Provide comprehensive profile, credentials, responsibilities, and contact info. Do not include search or navigation instructions.] Original query: "${query}"`;
      } else {
        enhancedQuery = `[Academic Hierarchy Query: ${primaryPerson.name}, ${primaryPerson.designation} in ${primaryPerson.officeOrDepartment}. Provide verified institutional details.] Original query: "${query}"`;
      }
    } else if (orgContext.targetCadre && orgContext.departmentName) {
      enhancedQuery = `[Academic Hierarchy Query: Cadre ${orgContext.targetCadre} in ${orgContext.departmentName}. Breakdown: ${orgContext.cadreCounts?.professorsCount} Professors, ${orgContext.cadreCounts?.associateProfessorsCount} Associate Professors, ${orgContext.cadreCounts?.assistantProfessorsCount} Assistant Professors.] Original query: "${query}"`;
    }

    const injectedContextText = `${contextLines.join('\n')}\n\n[MANDATORY ACADEMIC DIRECTIVES]\n${directives.map(d => `- ${d}`).join('\n')}`;

    return {
      originalQuery: query,
      enhancedQuery,
      organizationalContext: orgContext,
      organizationalDirectives: directives,
      injectedContextText,
      appliedEnhancement: true
    };
  }
}

export const promptEnhancer = new PromptEnhancer();

/**
 * 3. Express Middleware: promptEnhancerMiddleware
 * Intercepts incoming chat requests, parses organizational context,
 * and attaches enhancement metadata to the request for downstream RAG and LLM processing.
 */
export function promptEnhancerMiddleware(req: EnhancedChatRequest, res: Response, next: NextFunction): void {
  try {
    const message = req.body?.message;
    const history = req.body?.history || [];

    if (message && typeof message === 'string') {
      const enhancement = promptEnhancer.enhancePrompt(message, history);
      req.promptEnhancement = enhancement;
      // Allow downstream handlers to access the enhanced query if desired
      req.body.enhancedMessage = enhancement.enhancedQuery;
    }
  } catch (err) {
    console.error('Prompt enhancer middleware error:', err);
  }
  next();
}
