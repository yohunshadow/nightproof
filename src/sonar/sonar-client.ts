import type { SonarGateReport, SonarIssue } from "../types.js";

export interface SonarClientOptions {
  projectKey?: string;
  token?: string;
  baseUrl?: string;
  fetchImpl?: typeof fetch;
}

export async function fetchSonarGateReport(options: SonarClientOptions): Promise<SonarGateReport> {
  const checkedAt = new Date().toISOString();
  const projectKey = options.projectKey ?? process.env.SONAR_PROJECT_KEY;

  if (!projectKey) {
    return {
      projectKey: "unconfigured",
      live: false,
      status: "UNCONFIGURED",
      openIssues: 0,
      issues: [],
      checkedAt,
      note: "Set SONAR_PROJECT_KEY to enable live SonarQube Cloud gating.",
    };
  }

  const token = options.token ?? process.env.SONAR_TOKEN;
  const baseUrl = (options.baseUrl ?? process.env.SONAR_BASE_URL ?? "https://sonarcloud.io").replace(/\/$/, "");
  const fetchFn = options.fetchImpl ?? globalThis.fetch;

  if (!fetchFn) {
    return {
      projectKey,
      live: false,
      status: "WARN",
      openIssues: 0,
      issues: [],
      checkedAt,
      note: "Fetch implementation not available.",
    };
  }

  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const qgUrl = `${baseUrl}/api/qualitygates/project_status?projectKey=${encodeURIComponent(projectKey)}`;
    const issuesUrl = `${baseUrl}/api/issues/search?componentKeys=${encodeURIComponent(projectKey)}&resolved=false&ps=25`;

    const safeFetch = async (url: string) => {
      try {
        const res = await fetchFn(url, { headers, signal: controller.signal });
        return { res, error: null };
      } catch (err) {
        return { res: null, error: err };
      }
    };

    const [qgResult, issuesResult] = await Promise.all([
      safeFetch(qgUrl),
      safeFetch(issuesUrl),
    ]);

    clearTimeout(timeoutId);

    let status: "OK" | "ERROR" | "WARN" = "OK";
    let issues: SonarIssue[] = [];
    let openIssues = 0;
    let note: string | undefined;

    // Process Quality Gate response
    if (qgResult.res && qgResult.res.ok) {
      try {
        const qgData = (await qgResult.res.json()) as any;
        const qgStatus = qgData?.projectStatus?.status;
        if (qgStatus === "OK" || qgStatus === "ERROR" || qgStatus === "WARN") {
          status = qgStatus;
        } else if (qgStatus) {
          status = "WARN";
        }
      } catch (parseErr: any) {
        note = `Failed to parse quality gate response: ${parseErr?.message ?? String(parseErr)}`;
        status = "WARN";
      }
    } else {
      status = "WARN";
      note = "Failed to fetch quality gate status (network error or non-200 response).";
      if (qgResult.error) {
        note += ` Error: ${String(qgResult.error)}`;
      }
    }

    // Process Issues response
    if (issuesResult.res && issuesResult.res.ok) {
      try {
        const issuesData = (await issuesResult.res.json()) as any;
        openIssues = issuesData?.total ?? issuesData?.issues?.length ?? 0;
        if (Array.isArray(issuesData?.issues)) {
          issues = issuesData.issues.map((i: any) => ({
            key: i.key ?? "",
            rule: i.rule ?? "",
            severity: i.severity ?? "INFO",
            type: i.type ?? "CODE_SMELL",
            component: i.component ?? "",
            line: i.line,
            message: i.message ?? "",
          }));
        }
      } catch (parseErr: any) {
        const parseMsg = `Failed to parse issues response: ${parseErr?.message ?? String(parseErr)}`;
        note = note ? `${note}; ${parseMsg}` : parseMsg;
      }
    } else {
      const issueNote = "Failed to fetch issues search.";
      note = note ? `${note}; ${issueNote}` : issueNote;
      if (issuesResult.error) {
        note += ` Error: ${String(issuesResult.error)}`;
      }
    }

    return {
      projectKey,
      live: true,
      status,
      openIssues,
      issues,
      checkedAt,
      note,
    };
  } catch (error: any) {
    return {
      projectKey,
      live: false,
      status: "WARN",
      openIssues: 0,
      issues: [],
      checkedAt,
      note: `SonarQube fetch error: ${error?.message ?? String(error)}`,
    };
  }
}
