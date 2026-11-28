class Software {
    public title: string;
    public type: string;
    public problem: string;
    public code: string | null;
    public solution: string;
    public summary: string;
  
    constructor(title: string, type: string, problem: string, code: string | null, solution: string, summary: string) {
      this.title = title;
      this.type = type;
      this.problem = problem;
      this.code = code;
      this.solution = solution;
      this.summary = summary;
    }
}

export const sampleSoftware: Software = new Software(
    "Sample Software",
    "coding",
    "This is a sample problem description for the software.",
    "function sampleCode() { return 'Hello, World!'; }",
    "This is a sample solution description for the software.",
    "sample software problem solution"
);

export default Software;